import { Types } from 'mongoose';
import type { PipelineStage } from 'mongoose';
import { ClaimModel } from '@org/database';
import type { TClaimVolumeByProduct, TDashboardFilter, TDashboardSummary } from '@org/validations';

const PENDING_STATUSES = ['SUBMITTED', 'UNDER_REVIEW', 'AWAITING_INFORMATION'];

const DEADLINE_WARNING_DAYS = 2;

export class DashboardService {
  async getDashboardSummary(
    organizationId: string,
    filters: TDashboardFilter,
  ): Promise<TDashboardSummary> {
    const matchStage = this.buildMatchStage(organizationId, filters);

    const [summary] = await ClaimModel.aggregate<{
      totalClaims: number;
      pendingClaims: number;
      approvedClaims: number;
      rejectedClaims: number;
      requestedAmount: number;
      approvedAmount: number;
      averageProcessingTimeInHours: number | null;
      claimsApproachingDeadline: number;
      statusSummary: {
        status: string;
        count: number;
      }[];
    }>([
      matchStage,
      {
        $group: {
          _id: null,
          totalClaims: {
            $sum: 1,
          },
          pendingClaims: {
            $sum: {
              $cond: [
                {
                  $in: ['$status', PENDING_STATUSES],
                },
                1,
                0,
              ],
            },
          },
          approvedClaims: {
            $sum: {
              $cond: [
                {
                  $eq: ['$status', 'APPROVED'],
                },
                1,
                0,
              ],
            },
          },
          rejectedClaims: {
            $sum: {
              $cond: [
                {
                  $eq: ['$status', 'REJECTED'],
                },
                1,
                0,
              ],
            },
          },
          requestedAmount: {
            $sum: '$amount',
          },
          approvedAmount: {
            $sum: '$approvedAmount',
          },
          processingDurations: {
            $push: {
              $cond: [
                {
                  $and: [
                    {
                      $eq: ['$status', 'APPROVED'],
                    },
                    {
                      $ne: ['$submittedAt', null],
                    },
                    {
                      $ne: ['$completedAt', null],
                    },
                  ],
                },
                {
                  $divide: [
                    {
                      $subtract: ['$completedAt', '$submittedAt'],
                    },
                    1000 * 60 * 60,
                  ],
                },
                '$$REMOVE',
              ],
            },
          },
          approachingDeadlineClaims: {
            $sum: {
              $cond: [
                {
                  $and: [
                    {
                      $in: ['$status', PENDING_STATUSES],
                    },
                    {
                      $ne: ['$dueAt', null],
                    },
                    {
                      $lte: ['$dueAt', this.getDeadlineThreshold()],
                    },
                  ],
                },
                1,
                0,
              ],
            },
          },
          statuses: {
            $push: '$status',
          },
        },
      },
      {
        $project: {
          _id: 0,
          totalClaims: 1,
          pendingClaims: 1,
          approvedClaims: 1,
          rejectedClaims: 1,
          requestedAmount: 1,
          approvedAmount: 1,
          averageProcessingTimeInHours: {
            $cond: [
              {
                $gt: [
                  {
                    $size: '$processingDurations',
                  },
                  0,
                ],
              },
              {
                $avg: '$processingDurations',
              },
              null,
            ],
          },
          claimsApproachingDeadline: '$approachingDeadlineClaims',
          statusSummary: {
            $map: {
              input: {
                $setUnion: ['$statuses', []],
              },
              as: 'status',
              in: {
                status: '$$status',
                count: {
                  $size: {
                    $filter: {
                      input: '$statuses',
                      cond: {
                        $eq: ['$$this', '$$status'],
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    ]);

    return (
      summary ?? {
        totalClaims: 0,
        pendingClaims: 0,
        approvedClaims: 0,
        rejectedClaims: 0,
        requestedAmount: 0,
        approvedAmount: 0,
        averageProcessingTimeInHours: null,
        claimsApproachingDeadline: 0,
        statusSummary: [],
      }
    );
  }

  async getClaimVolumeByProduct(
    organizationId: string,
    filters: TDashboardFilter,
  ): Promise<TClaimVolumeByProduct[]> {
    const matchStage = this.buildMatchStage(organizationId, filters);

    const results = await ClaimModel.aggregate<TClaimVolumeByProduct>([
      matchStage,
      {
        $lookup: {
          from: 'insuranceproducts',
          localField: 'productId',
          foreignField: '_id',
          as: 'product',
        },
      },
      {
        $unwind: '$product',
      },
      {
        $group: {
          _id: '$productId',
          productName: {
            $first: '$product.name',
          },
          totalClaims: {
            $sum: 1,
          },
          approvedClaims: {
            $sum: {
              $cond: [
                {
                  $eq: ['$status', 'APPROVED'],
                },
                1,
                0,
              ],
            },
          },
          rejectedClaims: {
            $sum: {
              $cond: [
                {
                  $eq: ['$status', 'REJECTED'],
                },
                1,
                0,
              ],
            },
          },
          totalRequestedAmount: {
            $sum: '$amount',
          },
          totalApprovedAmount: {
            $sum: '$approvedAmount',
          },
          processingDurations: {
            $push: {
              $cond: [
                {
                  $and: [
                    {
                      $eq: ['$status', 'APPROVED'],
                    },
                    {
                      $ne: ['$submittedAt', null],
                    },
                    {
                      $ne: ['$completedAt', null],
                    },
                  ],
                },
                {
                  $divide: [
                    {
                      $subtract: ['$completedAt', '$submittedAt'],
                    },
                    1000 * 60 * 60,
                  ],
                },
                '$$REMOVE',
              ],
            },
          },
        },
      },
      {
        $project: {
          _id: 0,
          productId: '$_id',
          productName: 1,
          totalClaims: 1,
          approvedClaims: 1,
          rejectedClaims: 1,
          totalRequestedAmount: 1,
          totalApprovedAmount: 1,
          approvalRate: {
            $cond: [
              {
                $gt: ['$totalClaims', 0],
              },
              {
                $round: [
                  {
                    $multiply: [
                      {
                        $divide: ['$approvedClaims', '$totalClaims'],
                      },
                      100,
                    ],
                  },
                  2,
                ],
              },
              0,
            ],
          },
          averageProcessingTimeInHours: {
            $cond: [
              {
                $gt: [
                  {
                    $size: '$processingDurations',
                  },
                  0,
                ],
              },
              {
                $round: [
                  {
                    $avg: '$processingDurations',
                  },
                  2,
                ],
              },
              null,
            ],
          },
        },
      },
      {
        $sort: {
          totalClaims: -1,
        },
      },
    ]);

    return results;
  }

  private buildMatchStage(organizationId: string, filters: TDashboardFilter): PipelineStage.Match {
    const match: Record<string, unknown> = {
      organizationId: new Types.ObjectId(organizationId),
    };

    if (filters.productId) {
      match.productId = new Types.ObjectId(filters.productId);
    }

    if (filters.status) {
      match.status = filters.status;
    }

    if (filters.fromDate || filters.toDate) {
      match.createdAt = {};

      if (filters.fromDate) {
        match.createdAt = {
          ...(match.createdAt as Record<string, unknown>),
          $gte: filters.fromDate,
        };
      }

      if (filters.toDate) {
        match.createdAt = {
          ...(match.createdAt as Record<string, unknown>),
          $lte: filters.toDate,
        };
      }
    }

    return {
      $match: match,
    };
  }

  private getDeadlineThreshold(): Date {
    const threshold = new Date();

    threshold.setDate(threshold.getDate() + DEADLINE_WARNING_DAYS);

    return threshold;
  }
}

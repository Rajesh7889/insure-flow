import { Types } from 'mongoose';
import { ClaimDocumentFileModel, ClaimModel, type ClaimDocumentFileDocument } from '@org/database';
import type { TClaimDocumentFilter, TReviewDocumentInput } from '@org/validations';
import { ApiError, NotFoundError } from '../../common/api-error.js';
import { buildPagination, buildPaginationResponse } from '../../common/pagination.util.js';

export type TUploadedFileInfo = {
  originalName: string;
  storedFileName: string;
  mimeType: string;
  fileSize: number;
};

export class ClaimDocumentService {
  async uploadDocument(
    organizationId: string,
    claimId: string,
    userId: string,
    documentType: string,
    file: TUploadedFileInfo,
  ): Promise<ClaimDocumentFileDocument> {
    const claim = await ClaimModel.findOne({
      _id: new Types.ObjectId(claimId),
      organizationId: new Types.ObjectId(organizationId),
      customerId: new Types.ObjectId(userId),
    }).lean();

    if (!claim) {
      throw new NotFoundError('Claim not found');
    }

    return ClaimDocumentFileModel.create({
      organizationId,
      claimId,
      uploadedBy: userId,
      originalName: file.originalName,
      storedFileName: file.storedFileName,
      mimeType: file.mimeType,
      fileSize: file.fileSize,
      documentType,
      verificationStatus: 'PENDING',
    });
  }

  async listClaimDocuments(
    organizationId: string,
    claimId: string,
    userId: string,
    userRole: string,
    filters: TClaimDocumentFilter,
  ) {
    const claim = await ClaimModel.findOne({
      _id: new Types.ObjectId(claimId),
      organizationId: new Types.ObjectId(organizationId),
      ...(userRole === 'CUSTOMER'
        ? {
            customerId: new Types.ObjectId(userId),
          }
        : {}),
    }).lean();

    if (!claim) {
      throw new NotFoundError('Claim not found');
    }

    const query: Record<string, unknown> = {
      organizationId: new Types.ObjectId(organizationId),
      claimId: new Types.ObjectId(claimId),
    };

    if (filters.verificationStatus) {
      query.verificationStatus = filters.verificationStatus;
    }

    const pagination = buildPagination({
      page: filters.page,
      limit: filters.limit,
      sortBy: 'createdAt',
      sortDirection: 'desc',
    });

    const [documents, total] = await Promise.all([
      ClaimDocumentFileModel.find(query)
        .sort(pagination.sort)
        .skip(pagination.skip)
        .limit(pagination.limit)
        .lean(),
      ClaimDocumentFileModel.countDocuments(query),
    ]);

    return {
      documents: documents as ClaimDocumentFileDocument[],
      pagination: buildPaginationResponse(filters.page, filters.limit, total),
    };
  }

  async getClaimDocument(
    organizationId: string,
    claimId: string,
    documentId: string,
    userId: string,
    userRole: string,
  ): Promise<ClaimDocumentFileDocument> {
    const claim = await ClaimModel.findOne({
      _id: new Types.ObjectId(claimId),
      organizationId: new Types.ObjectId(organizationId),
      ...(userRole === 'CUSTOMER'
        ? {
            customerId: new Types.ObjectId(userId),
          }
        : {}),
    }).lean();

    if (!claim) {
      throw new NotFoundError('Claim not found');
    }

    const document = await ClaimDocumentFileModel.findOne({
      _id: new Types.ObjectId(documentId),
      organizationId: new Types.ObjectId(organizationId),
      claimId: new Types.ObjectId(claimId),
    }).lean();

    if (!document) {
      throw new NotFoundError('Document not found');
    }

    return document as ClaimDocumentFileDocument;
  }

  async reviewDocument(
    organizationId: string,
    claimId: string,
    documentId: string,
    reviewerId: string,
    input: TReviewDocumentInput,
  ): Promise<ClaimDocumentFileDocument> {
    const document = await ClaimDocumentFileModel.findOneAndUpdate(
      {
        _id: new Types.ObjectId(documentId),
        organizationId: new Types.ObjectId(organizationId),
        claimId: new Types.ObjectId(claimId),
      },
      {
        $set: {
          verificationStatus: input.verificationStatus,
          reviewerComment: input.reviewerComment,
          reviewedBy: reviewerId,
          reviewedAt: new Date(),
        },
      },
      {
        new: true,
        runValidators: true,
      },
    ).lean();

    if (!document) {
      throw new NotFoundError('Document not found');
    }

    return document as ClaimDocumentFileDocument;
  }

  async deleteDocument(
    organizationId: string,
    claimId: string,
    documentId: string,
    userId: string,
  ): Promise<void> {
    const result = await ClaimDocumentFileModel.deleteOne({
      _id: new Types.ObjectId(documentId),
      organizationId: new Types.ObjectId(organizationId),
      claimId: new Types.ObjectId(claimId),
      uploadedBy: new Types.ObjectId(userId),
      verificationStatus: 'PENDING',
    });

    if (result.deletedCount === 0) {
      throw new ApiError(404, 'Pending document not found or you are not allowed to delete it');
    }
  }
}

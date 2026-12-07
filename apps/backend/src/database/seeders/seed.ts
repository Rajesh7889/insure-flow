import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import {
  OrganizationModel,
  UserModel,
  InsuranceProductModel,
  FormDefinitionModel,
  WorkflowDefinitionModel,
  ClaimModel,
  connectDatabase,
} from '@org/database';

const ORGANIZATION_COUNT = 3;
const USERS_PER_ORGANIZATION = 7;
const PRODUCT_COUNT = 5;
const FORM_COUNT = 5;
const WORKFLOW_COUNT = 5;
const CLAIM_COUNT = 100;

const INSURANCE_TYPES = ['VEHICLE', 'PROPERTY', 'TRAVEL', 'HEALTH', 'LIFE'] as const;

const CLAIM_STATUSES = [
  'DRAFT',
  'SUBMITTED',
  'UNDER_REVIEW',
  'AWAITING_INFORMATION',
  'APPROVED',
  'REJECTED',
  'CANCELLED',
] as const;

function getRandomItem<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function getRandomNumber(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getRandomDate(daysBack: number): Date {
  const date = new Date();

  date.setDate(date.getDate() - getRandomNumber(0, daysBack));

  return date;
}

async function seedOrganizations() {
  const organizations = [];

  for (let index = 1; index <= ORGANIZATION_COUNT; index += 1) {
    organizations.push({
      name: `Insurance Company ${index}`,
      slug: `insurance-company-${index}`,
      email: `admin${index}@insurance.com`,
      isActive: true,
    });
  }

  return OrganizationModel.insertMany(organizations);
}

async function seedUsers(organizationIds: mongoose.Types.ObjectId[]) {
  const passwordHash = await bcrypt.hash('Password123', 10);

  const users = [];

  users.push({
    organizationId: organizationIds[0],
    name: 'Super Admin',
    email: 'super.admin@insureflow.com',
    passwordHash,
    role: 'SUPER_ADMIN',
    isActive: true,
  });

  for (
    let organizationIndex = 0;
    organizationIndex < organizationIds.length;
    organizationIndex += 1
  ) {
    const organizationId = organizationIds[organizationIndex];

    users.push({
      organizationId,
      name: `Org Admin ${organizationIndex + 1}`,
      email: `org.admin.${organizationIndex + 1}@insurance.com`,
      passwordHash,
      role: 'ORGANIZATION_ADMIN',
      isActive: true,
    });

    users.push({
      organizationId,
      name: `Claims Officer ${organizationIndex + 1}`,
      email: `claims.officer.${organizationIndex + 1}@insurance.com`,
      passwordHash,
      role: 'CLAIMS_OFFICER',
      isActive: true,
    });

    users.push({
      organizationId,
      name: `Reviewer ${organizationIndex + 1}`,
      email: `reviewer.${organizationIndex + 1}@insurance.com`,
      passwordHash,
      role: 'REVIEWER',
      isActive: true,
    });

    for (let customerIndex = 1; customerIndex <= 4; customerIndex += 1) {
      users.push({
        organizationId,
        name: `Customer ${organizationIndex + 1}-${customerIndex}`,
        email: `customer.${organizationIndex + 1}.${customerIndex}@insurance.com`,
        passwordHash,
        role: 'CUSTOMER',
        isActive: true,
      });
    }
  }

  return UserModel.insertMany(users);
}

async function seedInsuranceProducts(organizationIds: mongoose.Types.ObjectId[]) {
  const products = [];

  for (let index = 0; index < PRODUCT_COUNT; index += 1) {
    const organizationId = organizationIds[index % organizationIds.length];

    products.push({
      organizationId,
      name: `${INSURANCE_TYPES[index]} Insurance`,
      type: INSURANCE_TYPES[index],
      description: `Seed ${INSURANCE_TYPES[index]} insurance product`,
      eligibilityRules: [],
      coverageLimits: [
        {
          label: 'Maximum claim amount',
          amount: 500000,
          currency: 'INR',
        },
      ],
      requiredDocumentTypes: ['IDENTITY_PROOF', 'DAMAGE_PHOTOS'],
      isActive: true,
    });
  }

  return InsuranceProductModel.insertMany(products);
}

async function seedFormDefinitions(
  organizationIds: mongoose.Types.ObjectId[],
  productIds: mongoose.Types.ObjectId[],
  userIds: mongoose.Types.ObjectId[],
) {
  const forms = [];

  for (let index = 0; index < FORM_COUNT; index += 1) {
    const product = productIds[index];

    const organizationId = organizationIds[index % organizationIds.length];

    const createdBy = userIds[index % userIds.length];

    forms.push({
      organizationId,
      productId: product,
      name: `${INSURANCE_TYPES[index]} Claim Form`,
      description: `Seed claim form for ${INSURANCE_TYPES[index]} insurance`,
      version: 1,
      status: 'PUBLISHED',
      definition: {
        fields: [
          {
            id: 'incidentDate',
            label: 'Incident date',
            type: 'DATE',
            required: true,
            options: [],
            validations: [],
            visibilityRules: [],
            childFields: [],
          },
          {
            id: 'estimatedAmount',
            label: 'Estimated claim amount',
            type: 'NUMBER',
            required: true,
            options: [],
            validations: [
              {
                type: 'MIN',
                value: 1,
                message: 'Amount must be greater than zero',
              },
            ],
            visibilityRules: [],
            childFields: [],
          },
          {
            id: 'description',
            label: 'Incident description',
            type: 'TEXT',
            required: true,
            options: [],
            validations: [],
            visibilityRules: [],
            childFields: [],
          },
        ],
        conditionalLogic: [],
      },
      publishedAt: new Date(),
      publishedBy: createdBy,
      createdBy,
    });
  }

  return FormDefinitionModel.insertMany(forms);
}

async function seedWorkflowDefinitions(
  organizationIds: mongoose.Types.ObjectId[],
  productIds: mongoose.Types.ObjectId[],
  userIds: mongoose.Types.ObjectId[],
) {
  const workflows = [];

  for (let index = 0; index < WORKFLOW_COUNT; index += 1) {
    const product = productIds[index];

    const organizationId = organizationIds[index % organizationIds.length];

    const createdBy = userIds[index % userIds.length];

    workflows.push({
      organizationId,
      productId: product,
      name: `${INSURANCE_TYPES[index]} Claim Workflow`,
      description: `Seed workflow for ${INSURANCE_TYPES[index]} insurance`,
      version: 1,
      status: 'PUBLISHED',
      stages: [
        {
          id: 'initial-review',
          name: 'Initial Review',
          assignedRole: 'CLAIMS_OFFICER',
          isFinalApproval: false,
          rejectionEndsWorkflow: true,
          escalationHours: 48,
          onApproveNextStageId: 'final-approval',
          onRejectStatus: 'REJECTED',
          conditions: [],
        },
        {
          id: 'final-approval',
          name: 'Final Approval',
          assignedRole: 'REVIEWER',
          isFinalApproval: true,
          rejectionEndsWorkflow: true,
          escalationHours: 72,
          onRejectStatus: 'REJECTED',
          conditions: [],
        },
      ],
      publishedAt: new Date(),
      createdBy,
    });
  }

  return WorkflowDefinitionModel.insertMany(workflows);
}

async function seedClaims(
  organizationIds: mongoose.Types.ObjectId[],
  productIds: mongoose.Types.ObjectId[],
  formDefinitionIds: mongoose.Types.ObjectId[],
  workflowDefinitionIds: mongoose.Types.ObjectId[],
  users: {
    _id: mongoose.Types.ObjectId;
    organizationId: mongoose.Types.ObjectId;
    role: string;
  }[],
) {
  const claims = [];

  for (let index = 0; index < CLAIM_COUNT; index += 1) {
    const productIndex = index % productIds.length;

    const product = productIds[productIndex];
    const formDefinition = formDefinitionIds[productIndex];
    const workflowDefinition = workflowDefinitionIds[productIndex];

    const customers = users.filter(
      (user) =>
        user.role === 'CUSTOMER' &&
        user.organizationId.toString() ===
          organizationIds[productIndex % organizationIds.length].toString(),
    );

    const customer = customers.length ? getRandomItem(customers) : users[0];

    const status = getRandomItem(CLAIM_STATUSES);

    const submittedAt =
      status === 'DRAFT' || status === 'CANCELLED' ? undefined : getRandomDate(90);

    const completedAt =
      status === 'APPROVED' || status === 'REJECTED' ? getRandomDate(30) : undefined;

    const amount = getRandomNumber(1000, 500000);

    claims.push({
      organizationId: organizationIds[productIndex % organizationIds.length],
      customerId: customer._id,
      productId: product,
      formVersionId: formDefinition,
      workflowVersionId: workflowDefinition,
      formSnapshot: {
        formDefinitionId: formDefinition.toString(),
        version: 1,
        name: 'Seed Claim Form',
        definition: {
          fields: [],
          conditionalLogic: [],
        },
      },
      workflowSnapshot: {
        workflowDefinitionId: workflowDefinition.toString(),
        version: 1,
        name: 'Seed Claim Workflow',
        stages: [],
      },
      formData: {
        incidentDate: getRandomDate(30).toISOString(),
        estimatedAmount: amount,
        description: 'Seed claim description',
      },
      amount,
      approvedAmount: status === 'APPROVED' ? amount : 0,
      status,
      currentStageId:
        status === 'DRAFT' ||
        status === 'CANCELLED' ||
        status === 'APPROVED' ||
        status === 'REJECTED'
          ? undefined
          : 'initial-review',
      submittedAt,
      completedAt,
      dueAt:
        status === 'SUBMITTED' || status === 'UNDER_REVIEW' || status === 'AWAITING_INFORMATION'
          ? getRandomDate(-7)
          : undefined,
      history: [
        {
          action: 'CREATED',
          actorId: customer._id,
          comment: 'Claim draft created',
          metadata: {},
          occurredAt: getRandomDate(90),
        },
        ...(submittedAt
          ? [
              {
                action: 'SUBMITTED',
                actorId: customer._id,
                toStageId: 'initial-review',
                comment: 'Claim submitted',
                metadata: {},
                occurredAt: submittedAt,
              },
            ]
          : []),
      ],
    });
  }

  return ClaimModel.insertMany(claims);
}

async function seedDatabase() {
  await connectDatabase();

  await Promise.all([
    OrganizationModel.deleteMany({}),
    UserModel.deleteMany({}),
    InsuranceProductModel.deleteMany({}),
    FormDefinitionModel.deleteMany({}),
    WorkflowDefinitionModel.deleteMany({}),
    ClaimModel.deleteMany({}),
  ]);

  const organizations = await seedOrganizations();

  const organizationIds = organizations.map(
    (organization) => organization._id as mongoose.Types.ObjectId,
  );

  const users = await seedUsers(organizationIds);

  const userIds = users.map((user) => user._id as mongoose.Types.ObjectId);

  const products = await seedInsuranceProducts(organizationIds);

  const productIds = products.map((product) => product._id as mongoose.Types.ObjectId);

  const formDefinitions = await seedFormDefinitions(organizationIds, productIds, userIds);

  const formDefinitionIds = formDefinitions.map((form) => form._id as mongoose.Types.ObjectId);

  const workflowDefinitions = await seedWorkflowDefinitions(organizationIds, productIds, userIds);

  const workflowDefinitionIds = workflowDefinitions.map(
    (workflow) => workflow._id as mongoose.Types.ObjectId,
  );

  const claims = await seedClaims(
    organizationIds,
    productIds,
    formDefinitionIds,
    workflowDefinitionIds,
    users.map((user) => ({
      _id: user._id as mongoose.Types.ObjectId,
      organizationId: user.organizationId as mongoose.Types.ObjectId,
      role: user.role,
    })),
  );

  console.log('Database seeding completed');
  console.log(`Organizations: ${organizations.length}`);
  console.log(`Users: ${users.length}`);
  console.log(`Products: ${products.length}`);
  console.log(`Form definitions: ${formDefinitions.length}`);
  console.log(`Workflow definitions: ${workflowDefinitions.length}`);
  console.log(`Claims: ${claims.length}`);

  await mongoose.connection.close();
}

seedDatabase().catch((error) => {
  console.error('Database seeding failed');
  console.error(error);

  process.exit(1);
});

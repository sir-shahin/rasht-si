export type FundingRequestDraft = {
  projectId: string;
  projectTitle: string;
  organization: string;
  contactName: string;
  email: string;
  phone: string;
  amount: string;
  proposal: string;
};

export type StoredFundingRequest = FundingRequestDraft & {
  id: string;
  createdAt: string;
};

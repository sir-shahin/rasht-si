export type MapLocation = { lng: number; lat: number };

export type IssueReportDraft = {
  category: string;
  phone: string;
  description: string;
  location: MapLocation;
  fund: string;
};

export type StoredIssueReport = IssueReportDraft & {
  id: string;
  createdAt: string;
};

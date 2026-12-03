export type MapLocation = { lng: number; lat: number };

export type IssueReportDraft = {
  category: string;
  title: string;
  description: string;
  location: MapLocation;
};

export type StoredIssueReport = IssueReportDraft & {
  id: string;
  createdAt: string;
};

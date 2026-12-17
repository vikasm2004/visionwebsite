export interface Enquiry {
  id: string;
  name: string;
  mobile: string;
  email?: string;
  plot_number?: string;
  message?: string;
  created_at: string;
  status: "new" | "contacted" | "closed";
}

export interface BookingRequest {
  id: string;
  name: string;
  mobile: string;
  email?: string;
  visit_date: string;
  visit_time: string;
  plot_number?: string;
  message?: string;
  created_at: string;
  status: "pending" | "confirmed" | "cancelled";
}

export interface Plot {
  id: string;
  plot_number: string;
  dimensions?: string;
  area_sqft?: number;
  status: "available" | "reserved" | "sold";
  notes?: string;
}

export type PlotStatus = "available" | "reserved" | "sold";

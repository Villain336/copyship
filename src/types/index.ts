export interface User {
  id: string;
  email: string;
  full_name: string | null;
  company_name: string | null;
  stripe_customer_id: string | null;
  subscription_status: 'free' | 'active' | 'canceled' | 'past_due';
  subscription_plan: 'starter' | 'pro' | 'business' | null;
  created_at: string;
  updated_at: string;
}

export interface Project {
  id: string;
  user_id: string;
  name: string;
  domain: string | null;
  questionnaire_data: QuestionnaireData;
  created_at: string;
  updated_at: string;
}

export interface Document {
  id: string;
  project_id: string;
  user_id: string;
  type: DocumentType;
  title: string;
  content_html: string;
  content_markdown: string;
  version: number;
  is_published: boolean;
  published_url: string | null;
  custom_domain: string | null;
  metadata: Record<string, unknown>;
  created_at: string;
  updated_at: string;
}

export interface GeneratedPage {
  id: string;
  document_id: string;
  slug: string;
  custom_css: string | null;
  branding: PageBranding;
  is_active: boolean;
  view_count: number;
  created_at: string;
}

export type DocumentType =
  | 'terms_of_service'
  | 'privacy_policy'
  | 'cookie_policy'
  | 'acceptable_use'
  | 'dmca'
  | 'refund_policy';

export interface PageBranding {
  logo_url?: string;
  primary_color?: string;
  company_name?: string;
}

export interface QuestionnaireData {
  // Step 1: Company Info
  company_legal_name?: string;
  company_type?: 'llc' | 'c_corp' | 's_corp' | 'sole_proprietor';
  incorporation_state?: string;
  business_address?: string;
  website_url?: string;

  // Step 2: Product Info
  product_name?: string;
  product_description?: string;
  product_type?: 'saas' | 'mobile_app' | 'api' | 'marketplace' | 'other';
  target_audience?: 'b2b' | 'b2c' | 'both';

  // Step 3: Data Collection
  personal_data_collected?: string[];
  collects_children_data?: boolean;
  uses_cookies?: boolean;
  analytics_tools?: string[];

  // Step 4: Data Usage
  data_usage_purposes?: string[];
  shares_with_third_parties?: boolean;
  third_party_types?: string[];
  sells_personal_data?: boolean;

  // Step 5: Payments
  accepts_payments?: boolean;
  payment_processor?: string;
  billing_model?: 'subscription' | 'one_time' | 'usage_based' | 'freemium';
  offers_refunds?: boolean;
  refund_window?: string;
  refund_conditions?: 'any_reason' | 'defective_only' | 'case_by_case';

  // Step 6: User Content & IP
  allows_user_content?: boolean;
  user_content_ownership?: string;
  uses_content_for_ai?: boolean;
  has_api?: boolean;

  // Step 7: Geography & Compliance
  user_locations?: string[];
  needs_gdpr?: boolean;
  needs_ccpa?: boolean;
  industry_requirements?: string;

  // Step 8: Hosting & Security
  hosting_provider?: string;
  data_hosting_region?: string;
  encryption_at_rest?: 'yes' | 'no' | 'not_sure';
  encryption_in_transit?: boolean;
  breach_notification_process?: boolean;

  // Step 9: Preferences
  document_tone?: 'formal' | 'plain_english' | 'balanced';
  include_dmca?: boolean;
  include_aup?: boolean;
  governing_law?: string;
  dispute_resolution?: 'courts' | 'arbitration' | 'mediation';
  class_action_waiver?: boolean;

  // Step 10: Document Selection
  selected_documents?: DocumentType[];
}

export const DOCUMENT_TYPE_LABELS: Record<DocumentType, string> = {
  terms_of_service: 'Terms of Service',
  privacy_policy: 'Privacy Policy',
  cookie_policy: 'Cookie Policy',
  acceptable_use: 'Acceptable Use Policy',
  dmca: 'DMCA Policy',
  refund_policy: 'Refund Policy',
};

export const PLAN_LIMITS = {
  free: {
    projects: 1,
    documents: ['terms_of_service', 'privacy_policy'] as DocumentType[],
    custom_branding: false,
    custom_domain: false,
    api_access: false,
    team_members: 1,
  },
  starter: {
    projects: 1,
    documents: ['terms_of_service', 'privacy_policy', 'cookie_policy', 'acceptable_use', 'dmca', 'refund_policy'] as DocumentType[],
    custom_branding: false,
    custom_domain: false,
    api_access: false,
    team_members: 1,
  },
  pro: {
    projects: 5,
    documents: ['terms_of_service', 'privacy_policy', 'cookie_policy', 'acceptable_use', 'dmca', 'refund_policy'] as DocumentType[],
    custom_branding: true,
    custom_domain: false,
    api_access: false,
    team_members: 1,
  },
  business: {
    projects: Infinity,
    documents: ['terms_of_service', 'privacy_policy', 'cookie_policy', 'acceptable_use', 'dmca', 'refund_policy'] as DocumentType[],
    custom_branding: true,
    custom_domain: true,
    api_access: true,
    team_members: 5,
  },
};

export const PRICING_PLANS = [
  {
    name: 'Starter',
    id: 'starter' as const,
    monthlyPrice: 19,
    yearlyPrice: 190,
    description: 'Perfect for a single SaaS product',
    features: [
      '1 project',
      'All 6 document types',
      'Hosted pages (CopyShip branding)',
      'Export as HTML/Markdown',
      'Email support',
    ],
  },
  {
    name: 'Pro',
    id: 'pro' as const,
    monthlyPrice: 39,
    yearlyPrice: 390,
    description: 'For growing businesses with multiple products',
    features: [
      'Up to 5 projects',
      'All document types',
      'Custom branding (no CopyShip badge)',
      'Priority regeneration',
      'Export in all formats',
      'Chat support',
    ],
    popular: true,
  },
  {
    name: 'Business',
    id: 'business' as const,
    monthlyPrice: 79,
    yearlyPrice: 790,
    description: 'For agencies and teams',
    features: [
      'Unlimited projects',
      'All Pro features',
      'White-label hosted pages',
      'API access',
      'Team members (up to 5)',
      'Custom domain support',
      'Dedicated support',
    ],
  },
];

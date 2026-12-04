/**
 * Murmur API Types
 * Derived from frontend-api-reference.md
 * Do not invent fields - these must match the documented backend contracts exactly.
 */

// ============================================
// Base Types
// ============================================

export type UUID = string & { readonly __brand: unique symbol };

export type Visibility = 'public' | 'unlisted' | 'private';

export interface MediaObject {
  id: UUID;
  mime_type: string;
  width: number;
  height: number;
  blurhash: string;
  created_at: string; // ISO 8601
}

export interface PaginationResponse<T> {
  items: T[];
  next_cursor: string;
  has_more: boolean;
  server_time: string;
}

// ============================================
// Public Endpoints
// ============================================

export interface PublicPost {
  id: UUID;
  content: string;
  visibility: Visibility;
  created_at: string;
  updated_at: string;
  media: MediaObject[];
}

export type PublicFeedResponse = PaginationResponse<PublicPost>;

export interface PublicSearchParams {
  q: string;
  cursor?: string;
  limit?: number;
}

export type PublicSearchResponse = PaginationResponse<PublicPost>;

// ============================================
// Auth Types
// ============================================

export interface LoginRequest {
  identifier: string;
  password: string;
}

export interface TokenPair {
  access_token: string;
  refresh_token: string;
  access_expires_in: number; // seconds
  refresh_expires_in: number; // seconds
}

export interface LoginResponse extends TokenPair {}

export interface RefreshRequest {
  refresh_token: string;
}

export interface RefreshResponse extends TokenPair {}

export interface LogoutResponse {
  ok: true;
}

export interface OwnerPrincipal {
  id: UUID;
  email: string;
  created_at: string;
}

export interface ChangePasswordRequest {
  current_password: string;
  new_password: string;
}

export interface Session {
  id: UUID;
  device_id: UUID;
  device_name: string;
  ip: string;
  user_agent: string;
  created_at: string;
  last_used_at: string;
  current: boolean;
}

export interface SessionsResponse {
  sessions: Session[];
}

// ============================================
// Device Types
// ============================================

export interface RegisterDeviceRequest {
  device_name: string;
  device_id?: UUID; // optional, server generates if omitted
}

export interface RegisterDeviceResponse {
  device_id: UUID;
  device_token: string; // long-lived token for sync
}

export interface Device {
  id: UUID;
  name: string;
  created_at: string;
  last_seen_at: string;
}

export interface DevicesResponse {
  devices: Device[];
}

// ============================================
// Post Types (Owner CRUD)
// ============================================

export interface OwnerPost {
  id: UUID;
  content: string;
  visibility: Visibility;
  share_token: UUID | null; // only for unlisted
  created_at: string;
  updated_at: string;
  media: MediaObject[];
}

export interface CreatePostRequest {
  content: string;
  visibility: Visibility;
  media_ids?: UUID[];
}

export interface UpdatePostRequest {
  content?: string;
  visibility?: Visibility;
  media_ids?: UUID[]; // replaces entire media set
}

export type PostResponse = OwnerPost;

export interface PostsListParams {
  cursor?: string;
  limit?: number;
  visibility?: Visibility;
}

export type PostsListResponse = PaginationResponse<OwnerPost>;

export interface ResolveConflictRequest {
  content: string;
  visibility: Visibility;
  media_ids: UUID[];
}

export interface PostRevision {
  id: UUID;
  post_id: UUID;
  content: string;
  visibility: Visibility;
  created_at: string;
}

export interface PostRevisionsResponse {
  revisions: PostRevision[];
  next_cursor: string;
  has_more: boolean;
}

// ============================================
// Sync Types (Operation-Based, Gapless Sequences)
// ============================================

export type OperationType = 'create' | 'update' | 'delete';
export type EntityType = 'post';

export interface SyncOperation {
  id: UUID; // client-generated UUID
  type: OperationType;
  entity_type: EntityType;
  entity_id: UUID;
  payload: OwnerPost; // Full post for create/update
  client_timestamp: string;
}

export interface PushSyncRequest {
  base_sequence: number;
  operations: SyncOperation[];
}

export interface PushSyncSuccessResult {
  operation_id: UUID;
  status: 'applied';
  entity_id: UUID;
  entity_type: EntityType;
  server_timestamp: string;
}

export interface PushSyncConflictResult {
  operation_id: UUID;
  status: 'conflict';
  entity_id: UUID;
  entity_type: EntityType;
  server_entity: OwnerPost;
}

export type PushSyncResult = PushSyncSuccessResult | PushSyncConflictResult;

export interface PushSyncSuccessResponse {
  sequence: number;
  results: PushSyncSuccessResult[];
}

export interface PushSyncConflictResponse {
  sequence: number;
  conflicts: PushSyncConflictResult[];
}

export type PushSyncResponse = PushSyncSuccessResponse | PushSyncConflictResponse;

export interface PullSyncParams {
  since_sequence?: number;
  limit?: number;
}

export interface PulledOperation {
  id: UUID;
  sequence: number;
  type: OperationType;
  entity_type: EntityType;
  entity_id: UUID;
  payload: OwnerPost;
  timestamp: string;
}

export interface PullSyncResponse {
  sequence: number;
  operations: PulledOperation[];
  has_more: boolean;
}

export interface SyncStatusResponse {
  sequence: number;
  last_sync_at: string;
}

export interface SyncSnapshotResponse {
  sequence: number;
  posts: OwnerPost[];
  media: MediaObject[];
  devices: Device[];
}

// ============================================
// Media Types (Chunked Uploads)
// ============================================

export interface InitiateUploadRequest {
  filename: string;
  mime_type: string; // image/jpeg, image/png, image/webp
  size_bytes: number; // max 10MB
}

export interface InitiateUploadResponse {
  upload_id: UUID;
  chunk_size: number; // 5MB recommended
  expires_at: string;
}

export interface UploadProgressResponse {
  received_bytes: number;
}

export interface CompleteUploadResponse {
  media_id: UUID;
  mime_type: string;
  width: number;
  height: number;
  blurhash: string;
}

export interface SignedUrlRequest {
  expires_in?: number; // seconds, default 3600
}

export interface SignedUrlResponse {
  url: string;
  expires_at: string;
}

// ============================================
// Search (Owner)
// ============================================

export type OwnerSearchParams = PublicSearchParams;
export type OwnerSearchResponse = PaginationResponse<OwnerPost>;

// ============================================
// Admin Types
// ============================================

export interface CreateExportResponse {
  export_id: UUID;
  status: 'pending';
  created_at: string;
}

export interface ExportStatusResponse {
  export_id: UUID;
  status: 'completed' | 'pending' | 'failed';
  download_url?: string;
  expires_at?: string;
  created_at: string;
}

export interface DiagnosticsResponse {
  database: { status: string; connections: number };
  storage: { type: string; bucket: string; status: string };
  sync: { sequences: number; pending_operations: number };
  jobs: { running: number; queued: number };
}

// ============================================
// Error Types
// ============================================

export interface ApiError {
  error: {
    code: string;
    message: string;
    request_id: UUID;
  };
}

export type ApiErrorCode =
  | 'validation_error'
  | 'unauthorized'
  | 'forbidden'
  | 'not_found'
  | 'conflict'
  | 'refresh_reuse_detected'
  | 'reauthentication_required'
  | 'too_many_requests'
  | 'internal_error'
  | 'media_in_use';

// ============================================
// Health/Metrics
// ============================================

export interface HealthLiveResponse {
  status: 'ok';
}

export interface HealthReadyResponse {
  status: 'ok';
  database: 'connected' | 'disconnected';
}

// ============================================
// Type Guards
// ============================================

export function isPushSyncSuccess(response: PushSyncResponse): response is PushSyncSuccessResponse {
  return 'results' in response;
}

export function isPushSyncConflict(response: PushSyncResponse): response is PushSyncConflictResponse {
  return 'conflicts' in response;
}

export function isApiError(error: unknown): error is ApiError {
  return (
    typeof error === 'object' &&
    error !== null &&
    'error' in error &&
    typeof (error as ApiError).error === 'object' &&
    'code' in (error as ApiError).error
  );
}
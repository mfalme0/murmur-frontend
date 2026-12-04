# Murmur Frontend Integration Map

Maps every frontend feature to its documented backend capability from `frontend-api-reference.md`.

> **Contract source status:** `frontend-api-reference.md` is not present in this checkout. The endpoint names and check marks below are inherited from this map and have not been independently verified against the backend specification during the current build. Treat them as provisional. The client implementation and TypeScript types are not a substitute for the source contract.

| Frontend Feature | Backend Capability | Contract Verified | Notes |
|---|---|---|---|
| **Authentication** | | | |
| Login | `POST /auth/login` | ✅ | Returns access + refresh tokens |
| Register | Not documented | ❌ | Backend endpoint needed |
| Password Recovery | Not documented | ❌ | Backend endpoint needed |
| Session Expired | `GET /auth/me` + 401 handling | ✅ | Auto-refresh via `/auth/refresh` |
| Logout | `POST /auth/logout` | ✅ | Single session |
| Logout All Sessions | `POST /auth/logout-all` | ✅ | All sessions |
| Change Password | `POST /auth/password/change` | ✅ | Revokes other sessions |
| **Session Management** | | | |
| List Sessions | `GET /auth/sessions` | ✅ | Device info, IP, last used |
| Revoke Session | `DELETE /auth/sessions/{id}` | ✅ | Individual session revocation |
| **Device Management** | | | |
| Register Device | `POST /devices` | ✅ | Returns device_token for sync |
| List Devices | `GET /devices` | ✅ | Device name, last seen |
| Revoke Device | `DELETE /devices/{id}` | ✅ | Revokes device + sessions |
| **Public Feed** | | | |
| Public Feed (Following) | `GET /public/feed` | ✅ | Paginated, cursor-based |
| Latest Feed | `GET /public/feed` | ✅ | Same endpoint, different sort |
| For You Feed | Not documented | ❌ | Backend capability needed |
| Atom Feed | `GET /public/feed.xml` | ✅ | RSS/Atom support |
| JSON Feed | `GET /public/feed.json` | ✅ | JSON Feed 1.1 |
| **Posts (Public)** | | | |
| View Public Post | `GET /public/posts/{id}` | ✅ | Returns post object |
| View Unlisted Post | `GET /public/u/{shareToken}` | ✅ | Share token access |
| Search Public Posts | `GET /public/search` | ✅ | Full-text, rate limited |
| **Posts (Owner)** | | | |
| Create Post | `POST /posts` | ✅ | Content, visibility, media_ids |
| List Own Posts | `GET /posts` | ✅ | All visibilities, filterable |
| Get Post | `GET /posts/{id}` | ✅ | Any visibility |
| Update Post | `PATCH /posts/{id}` | ✅ | Partial updates, media replace |
| Delete Post | `DELETE /posts/{id}` | ✅ | Cascades to media |
| Resolve Conflict | `POST /posts/{id}/resolve` | ✅ | Sync conflict resolution |
| Post Revisions | `GET /posts/{id}/revisions` | ✅ | History/audit trail |
| **Sync (Operation-Based)** | | | |
| Push Operations | `POST /sync/push` | ✅ | Gapless sequences, conflict detection |
| Pull Operations | `GET /sync/pull` | ✅ | Since sequence, paginated |
| Sync Status | `GET /sync/status` | ✅ | Current sequence, last sync |
| Full Snapshot | `GET /sync/snapshot` | ✅ | Initial sync, recovery |
| **Media** | | | |
| Initiate Upload | `POST /media/uploads` | ✅ | Chunked, 5MB chunks, 10MB max |
| Upload Chunk | `PUT /media/uploads/{id}` | ✅ | Content-Range header |
| Check Progress | `HEAD /media/uploads/{id}` | ✅ | Returns bytes received |
| Complete Upload | `POST /media/uploads/{id}/complete` | ✅ | Returns media_id for posts |
| Get Media Metadata | `GET /media/{id}` | ✅ | Owner view (all visibilities) |
| Stream Media | `GET /media/{id}/content` | ✅ | Binary stream |
| Signed URL | `POST /media/{id}/signed-url` | ✅ | Direct S3 access, TTL |
| Delete Media | `DELETE /media/{id}` | ✅ | Only if not attached |
| **Search (Owner)** | | | |
| Search Own Posts | `GET /search` | ✅ | Full-text, same as public |
| **Notifications** | | | |
| Notifications | Not documented | ❌ | No endpoint in spec |
| Mark as Read | Not documented | ❌ | No endpoint in spec |
| Preferences | Not documented | ❌ | No endpoint in spec |
| **Bookmarks** | | | |
| List Bookmarks | Not documented | ❌ | No endpoint in spec |
| Add Bookmark | Not documented | ❌ | No endpoint in spec |
| Remove Bookmark | Not documented | ❌ | No endpoint in spec |
| **Reactions/Reposts** | | | |
| React to Post | Not documented | ❌ | No endpoint in spec |
| Repost | Not documented | ❌ | No endpoint in spec |
| **Follow/Unfollow** | | | |
| Follow User | Not documented | ❌ | No endpoint in spec |
| Unfollow User | Not documented | ❌ | No endpoint in spec |
| Followers/Following Lists | Not documented | ❌ | No endpoint in spec |
| **Profiles** | | | |
| View Profile | Not documented | ❌ | No endpoint in spec |
| Edit Profile | Not documented | ❌ | No endpoint in spec |
| **Admin** | | | |
| Data Export | `POST /admin/export` | ✅ | Async, download URL |
| Diagnostics | `GET /admin/diagnostics` | ✅ | System health |
| **Health** | | | |
| Liveness | `GET /health/live` | ✅ | Process alive |
| Readiness | `GET /health/ready` | ✅ | DB + deps |

## Missing Backend Capabilities (Unavailable in the Frontend)

The following features do not have documented backend endpoints and are intentionally not presented as working frontend features:

1. **User Registration** - Need `POST /auth/register`
2. **Password Reset** - Need `POST /auth/password/reset` + `POST /auth/password/reset/confirm`
3. **Notifications** - Need WebSocket/SSE + `GET /notifications`, `PATCH /notifications/{id}/read`
4. **Bookmarks** - Need `GET /bookmarks`, `POST /bookmarks`, `DELETE /bookmarks/{id}`
5. **Reactions** - Need `POST /posts/{id}/reactions`, `DELETE /posts/{id}/reactions`
6. **Reposts** - Need `POST /posts/{id}/repost`, `DELETE /posts/{id}/repost`
7. **Follow/Unfollow** - Need `POST /follows`, `DELETE /follows/{id}`, `GET /follows/following`, `GET /follows/followers`
8. **Profile Management** - Need `GET /users/{username}`, `PATCH /users/me`
9. **Search (Hashtags/Topics)** - Need topic/hashtag search endpoints

## Integration Rules Compliance

- ✅ No invented endpoint paths
- ✅ No invented request/response fields
- ✅ Authentication follows documented JWT + refresh token flow
- ✅ Media uploads follow documented chunked upload protocol
- ✅ Sync follows documented operation-based gapless sequence
- ✅ All API calls through central `api-client.ts`
- ✅ Types derived from documented contracts
- ✅ No secrets in browser code
- ✅ Secure token storage (localStorage with HttpOnly cookie alternative noted)

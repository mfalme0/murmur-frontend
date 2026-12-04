# MURMUR — FRONTEND BUILD SPECIFICATION

**Project:** Murmur  
**Document:** Frontend Architecture, Design System & Implementation Plan  
**Status:** Build specification  
**Scope:** Frontend only  
**Product category:** Personal social platform / lightweight community network

---

# 1. Product Vision

## 1.1 What is Murmur?

Murmur is a personal social platform designed as an alternative to conventional social media platforms.

It should feel like a place where people can:
- Share thoughts without needing to perform.
- Discuss technology, engineering, hobbies and everyday life.
- Follow interesting people and projects.
- Publish short posts and longer thoughts.
- Participate in conversations.
- Share discoveries, experiments and unfinished ideas.
- Browse without being pressured to engage.

Murmur is not intended to reproduce the attention economy of Twitter/X.

The product should prioritise meaningful interaction, personal control and a calm browsing experience.

## 1.2 Core philosophy

**A little less noise.**

Product principles:

1. No engagement Olympics.
2. Chronological feeds should be available and easy to access.
3. No algorithmic manipulation by default.
4. No forced posting streaks.
5. No engagement-based notifications designed to create anxiety.
6. No unnecessary gamification.
7. No pressure to maintain an online presence.
8. Users should control their experience.
9. Privacy and security must be considered throughout development.
10. The platform should remain useful even when someone only visits occasionally.

## 1.3 Target experience

Murmur should feel like a combination of:
- A lightweight social network.
- A developer and enthusiast community.
- A personal microblogging platform.
- A quiet discussion space.

Avoid making it look like a corporate collaboration tool.

Avoid making it look like a gaming dashboard.

Avoid excessive gradients, animations, badges and engagement indicators.

---

# 2. Mandatory Initial Repository Inspection

Before writing code, inspect the entire existing frontend repository.

Determine:

- Existing framework and version.
- Package manager.
- Existing application structure.
- Routing implementation.
- Component architecture.
- Styling system.
- State management.
- Existing design tokens.
- Existing authentication implementation.
- API client implementation.
- Integration documentation.
- Existing environment variables.
- Existing tests.
- Existing build and deployment configuration.

Do not replace existing architecture without justification.

Do not introduce a new framework simply because it is preferred.

Preserve existing working functionality.

## 2.1 Integration documentation is authoritative

Locate and read the supplied Murmur integration documentation.

Extract:

- Authentication mechanisms.
- API base URLs.
- Request and response schemas.
- Endpoint definitions.
- Pagination mechanisms.
- Error response formats.
- File upload mechanisms.
- Media handling.
- WebSocket or server-sent event protocols.
- Rate limits.
- Permissions.
- Available capabilities.
- Required headers.
- Token refresh behaviour.

Create an internal implementation reference:

`docs/INTEGRATION_MAP.md`

This document must map every frontend feature to its documented backend capability.

Example:

| Frontend feature | Backend capability | Contract verified |
|---|---|---|
| Login | Documented authentication endpoint | Yes/No |
| Registration | Documented registration endpoint | Yes/No |
| Feed | Documented feed endpoint | Yes/No |
| Create post | Documented post creation endpoint | Yes/No |
| Reactions | Documented reaction endpoint | Yes/No |
| Replies | Documented reply endpoint | Yes/No |
| Search | Documented search capability | Yes/No |
| Notifications | Documented notification capability | Yes/No |

The table is an implementation checklist, not permission to invent endpoints.

If a capability is absent from the integration documentation, mark it as unavailable.

Never silently simulate successful backend functionality.

## 2.2 Integration rules

- Do not invent endpoint paths.
- Do not invent request fields.
- Do not invent response fields.
- Do not assume authentication uses JWT.
- Do not assume authentication uses OAuth.
- Do not assume WebSockets exist.
- Do not assume media uploads are supported.
- Do not assume a feature exists because another social platform provides it.
- Follow the documented contracts exactly.
- Keep backend-specific implementation behind service abstractions.
- Do not hardcode secrets or API credentials.
- Do not expose privileged backend credentials in browser code.

If the documentation is incomplete, document the missing information and continue with frontend work that can be completed independently.

---

# 3. Technology and Architecture

Use the existing project stack wherever possible.

If the repository is genuinely empty, evaluate the following defaults:

- React.
- TypeScript.
- Vite.
- Tailwind CSS.
- React Router.
- TanStack Query for server-state management.
- Zustand for lightweight client-state management.
- Zod for runtime validation where appropriate.
- Vitest.
- React Testing Library.
- Playwright.

These are proposed defaults, not mandatory replacements for an established stack.

## 3.1 Architectural separation

Separate the application into:

1. Presentation layer.
2. Feature components.
3. Routing layer.
4. Application state.
5. API/service layer.
6. Authentication layer.
7. Shared utilities.
8. Design system.

Suggested structure:

```text
src/
├── app/
│   ├── App.tsx
│   ├── providers/
│   ├── router/
│   └── config/
│
├── components/
│   ├── ui/
│   ├── layout/
│   ├── navigation/
│   ├── feedback/
│   └── shared/
│
├── features/
│   ├── auth/
│   ├── feed/
│   ├── posts/
│   ├── replies/
│   ├── profiles/
│   ├── search/
│   ├── notifications/
│   ├── bookmarks/
│   ├── settings/
│   └── media/
│
├── services/
│   ├── api/
│   ├── auth/
│   └── repositories/
│
├── hooks/
├── stores/
├── types/
├── schemas/
├── utils/
├── styles/
└── assets/

docs/
├── INTEGRATION_MAP.md
├── ARCHITECTURE.md
├── DESIGN_SYSTEM.md
└── TESTING.md
```

Adapt the structure to the repository's established conventions.

## 3.2 API abstraction

All backend communication must happen through a central API client.

Requirements:

- Centralised base URL configuration.
- Consistent request handling.
- Consistent response parsing.
- Authentication integration based on documentation.
- Structured error handling.
- Request cancellation where appropriate.
- Timeouts where appropriate.
- Retry behaviour appropriate to the operation.
- Request deduplication where appropriate.
- Runtime validation for critical responses.
- Structured logging without sensitive information.

Never implement backend calls directly inside presentation components.

Create feature-specific service modules.

For example:

```text
services/
├── api-client.ts
├── auth-service.ts
├── feed-service.ts
├── post-service.ts
├── profile-service.ts
└── notification-service.ts
```

The names and methods must reflect actual documented backend functionality.

## 3.3 Type safety

Use TypeScript throughout.

Requirements:

- Strict mode.
- Avoid `any`.
- Define shared interfaces.
- Define API response types.
- Define component prop types.
- Validate external data where necessary.
- Handle nullable fields explicitly.
- Avoid unsafe type assertions.

Do not fabricate API types. Generate or derive them from the actual integration documentation where possible.

---

# 4. Visual Identity

## 4.1 Design direction

Murmur should feel understated, technical, comfortable and personal.

Visual inspiration:

- Terminal interfaces.
- Minimal editorial websites.
- Modern developer tools.
- Carefully designed reading interfaces.
- Dark-mode-first applications.

It should not resemble a direct Twitter clone.

## 4.2 Colour palette

Initial proposed palette:

| Token | Colour | Purpose |
|---|---|---|
| Background | #0B0E11 | Main background |
| Surface | #121820 | Cards and panels |
| Elevated | #19222B | Elevated surfaces |
| Border | #28343D | Dividers and borders |
| Primary text | #E8EDF2 | Main text |
| Secondary text | #98A5B1 | Supporting text |
| Muted text | #667481 | Metadata |
| Accent | #B8F36B | Primary accent |
| Accent muted | #25351F | Accent backgrounds |
| Danger | #EF7272 | Errors and destructive actions |
| Success | #80C995 | Success states |

Implement these as CSS variables or the existing theme token mechanism.

Do not scatter raw colour values throughout components.

## 4.3 Typography

Use a clean, readable sans-serif font.

Possible choices:
- Inter.
- Geist.
- System UI.

Use monospace typography selectively for:
- Technical metadata.
- Code snippets.
- Timestamps where appropriate.
- Project identifiers.

Avoid using monospace for every piece of content.

## 4.4 Interface characteristics

- Subtle borders.
- Minimal shadows.
- Moderate corner radii.
- Comfortable spacing.
- Clear hierarchy.
- Restrained accent usage.
- Readable text widths.
- Minimal animations.

The interface should be comfortable for extended reading.

---

# 5. Application Layout

Build a responsive three-part application layout.

## 5.1 Desktop

Left navigation:

- Murmur logo.
- Home.
- Explore.
- Notifications.
- Bookmarks.
- Profile.
- Settings.
- Compose button.

Main content:

- Current page heading.
- Feed navigation.
- Main content.
- Composer when applicable.

Right sidebar:

- Search.
- Suggested accounts, only if supported.
- Trending topics, only if supported.
- Optional profile context.
- Small product information section.

Do not populate the sidebar with invented live data.

## 5.2 Tablet

- Condense navigation.
- Preserve the primary feed.
- Reduce sidebar width.
- Allow sidebar collapse.
- Maintain readable content widths.

## 5.3 Mobile

- Single-column layout.
- Bottom navigation where appropriate.
- Compact top bar.
- Floating compose action where appropriate.
- Full-screen compose interface if needed.
- Touch-friendly interaction targets.
- No horizontal page overflow.

The mobile experience must not simply be a squeezed desktop layout.

---

# 6. Pages and Features

Implement features according to the capabilities verified in the integration map.

## 6.1 Authentication

Pages:

- Login.
- Registration, if supported.
- Password recovery, if supported.
- Session-expired state.
- Authentication callback, if required.

Requirements:

- Clear validation.
- Helpful error messages.
- Loading indicators.
- Disabled submission while processing.
- Accessible forms.
- Secure session handling.
- Proper logout behaviour.

Authentication must follow the documented backend flow.

Never store sensitive credentials in localStorage by default.

If the backend uses secure cookies, preserve the documented cookie and CORS behaviour.

If tokens are required, follow the integration specification's storage and refresh guidance.

Do not build a fake authentication system as though it were connected to the real backend.

## 6.2 Home Feed

The feed is the primary Murmur experience.

Feed tabs:

- Following.
- Latest.
- For You, only if the backend supports it.

Chronological feed should be the default where available.

Each post should display:

- Author avatar.
- Display name.
- Username.
- Timestamp.
- Post text.
- Media attachments where supported.
- Hashtags or topic metadata where supported.
- Reply count.
- Reaction count.
- Repost count where supported.
- Bookmark action where supported.

Interactions:

- Open author profile.
- Open post detail.
- Reply.
- React.
- Repost.
- Bookmark.
- Share.
- Copy post link, if supported.

Avoid unnecessary engagement statistics.

Make the post content visually dominant.

## 6.3 Post Composer

The composer must be comfortable and lightweight.

Requirements:

- Text input.
- Character counter if a limit exists.
- Media attachments if supported.
- Link previews if supported.
- Draft preservation where appropriate.
- Submit loading state.
- Validation.
- Clear failure feedback.
- Successful publishing feedback.

Do not invent a character limit.

Composer should support:

- Inline desktop composition.
- Dedicated mobile composition.
- Keyboard-friendly interaction.

Avoid unnecessary confirmation dialogs for ordinary posts.

## 6.4 Post Detail

Display:

- Original post.
- Author information.
- Timestamp.
- Media.
- Replies.
- Conversation context where available.

Interactions should use the same service abstractions as the feed.

Provide clear navigation back to the originating feed.

## 6.5 Replies and Conversations

Requirements:

- Display replies in a readable hierarchy.
- Preserve conversation context.
- Support reply composition where available.
- Show loading states.
- Show empty conversation states.
- Handle deleted or unavailable parent posts.
- Prevent accidental duplicate submissions.

Do not create artificial nested conversation behaviour unsupported by the API.

## 6.6 Profiles

Profile information may include:

- Avatar.
- Display name.
- Username.
- Bio.
- Website.
- Location, if supplied.
- Join date, if available.
- Posts.
- Replies.
- Media.
- Following and followers, if supported.

Profile actions:

- Follow/unfollow, if supported.
- Open website.
- Share profile.
- Edit own profile.

Do not display empty statistics just to imitate Twitter.

If a profile field is unavailable, omit it gracefully.

## 6.7 Explore and Search

Search must use documented search functionality.

Possible search categories:

- People.
- Posts.
- Topics.
- Hashtags.

Only implement categories supported by the integration.

Requirements:

- Search input.
- Debouncing.
- Loading state.
- Empty results.
- Error state.
- Clear search action.
- Pagination where supported.

Do not simulate search results in production mode.

## 6.8 Notifications

Implement only supported notification types.

Potential types:

- Replies.
- Mentions.
- Reactions.
- Follows.
- Reposts.

Requirements:

- Read/unread states.
- Mark as read if supported.
- Clear notification navigation.
- Empty state.
- Loading state.
- Error handling.

Do not introduce notifications designed solely to encourage habitual checking.

Notification preferences should be user-controlled where supported.

## 6.9 Bookmarks

Requirements:

- List saved posts.
- Open original posts.
- Remove bookmarks.
- Handle deleted or inaccessible posts.
- Empty state.

Do not make bookmarks public unless the backend explicitly supports that behaviour and the product specification requires it.

## 6.10 Settings

Create a settings area with clear sections.

Potential sections:

**Account**
- Display name.
- Username.
- Email, if editable.
- Password management, if supported.

**Appearance**
- Dark theme.
- Light theme.
- System preference.
- Accent preference, if appropriate.

**Privacy**
- Account visibility.
- Muted accounts.
- Blocked accounts.
- Profile discoverability.

Only expose controls supported by backend capabilities.

**Notifications**
- Notification preferences.
- Email preferences, if supported.
- Push preferences, if supported.

**Session**
- Logout.
- Session management, if supported.

Do not display non-functional controls.

---

# 7. Murmur-Specific Product Features

These are product concepts, not assumptions about backend capabilities.

Implement them only after confirming the integration contract or explicitly mark them as future work.

## 7.1 Quiet mode

A user-controlled mode that reduces interface interruptions.

Potential behaviour:

- Hide non-essential notification indicators.
- Disable optional notification sounds.
- Suppress promotional prompts.
- Reduce visual interruptions.

Do not interfere with essential account-security notifications.

## 7.2 Chronological feed preference

Allow users to choose chronological ordering as their default.

Persist the preference through the documented mechanism where available.

## 7.3 Reading-first design

Prioritise text and conversation quality over engagement metrics.

- Comfortable line length.
- Clear paragraph spacing.
- Minimal visual clutter.
- Expand long posts gracefully.
- Properly display links.
- Avoid autoplay media.

## 7.4 Build logs and project discussions

Provide a way to discuss technical projects naturally.

Potential tags:

- BUILD LOG.
- EXPERIMENT.
- QUESTION.
- DISCOVERY.
- THOUGHT.
- FIELD NOTES.

These can be ordinary post tags initially.

Do not introduce a separate project-post backend model without documentation.

## 7.5 No artificial gamification

Do not implement:

- Posting streaks.
- Daily activity scores.
- Follower leaderboards.
- Engagement rankings.
- Achievement systems.
- Pressure-based reminders.

---

# 8. Interaction and UX Requirements

Every interactive element must perform a meaningful action.

No decorative controls pretending to work.

Implement:

- Hover states.
- Focus states.
- Active states.
- Disabled states.
- Loading states.
- Success states.
- Error states.

Use consistent interaction patterns.

## 8.1 Feedback

Use unobtrusive toast notifications for:

- Successful actions.
- Failed actions.
- Network problems.
- Copy confirmations.

Avoid excessive modal dialogs.

## 8.2 Optimistic updates

Use optimistic UI only where safe.

Examples:

- Reactions.
- Bookmarks.
- Follow/unfollow.

Requirements:

- Revert on failure.
- Prevent duplicate actions.
- Handle concurrent updates.
- Maintain consistency with server state.

Never present an action as successful if the backend rejects it.

## 8.3 Loading

Implement:

- Initial page loading.
- Feed skeletons.
- Post skeletons.
- Profile skeletons.
- Pagination loading.
- Button-level loading.

Avoid unnecessary full-screen spinners.

## 8.4 Empty states

Examples:

No posts:

"Nothing here yet. Enjoy the quiet."

No bookmarks:

"Nothing saved for later."

No notifications:

"You're all caught up."

No search results:

"Nothing found. Try another search."

Keep messaging natural and understated.

---

# 9. Responsive Design

Test at:

- 360px mobile.
- 390px mobile.
- 430px mobile.
- 768px tablet.
- 1024px laptop.
- 1280px desktop.
- 1440px desktop.
- 1920px wide display.

Requirements:

- No horizontal overflow.
- No clipped post content.
- Responsive navigation.
- Correct modal sizing.
- Touch-friendly controls.
- Readable typography.
- Responsive media.
- Appropriate sidebar behaviour.

---

# 10. Accessibility

Target WCAG 2.2 AA where practical.

Requirements:

- Semantic HTML.
- Keyboard navigation.
- Visible focus indicators.
- Accessible forms.
- Screen-reader labels.
- Sufficient contrast.
- Reduced-motion support.
- Appropriate image alt text.
- Accessible notifications.
- Accessible modal focus management.

Do not rely on colour alone to communicate state.

---

# 11. Security

Security must be considered part of the frontend implementation.

Requirements:

- Never expose API secrets.
- Avoid unsafe HTML rendering.
- Sanitize untrusted content where necessary.
- Validate external URLs.
- Protect against XSS.
- Use safe link attributes.
- Do not log authentication credentials.
- Do not expose sensitive user data in client logs.
- Follow documented CORS and authentication rules.
- Avoid insecure persistent credential storage.
- Handle session expiry correctly.
- Avoid leaking private content through browser caches.

Treat user-generated content as untrusted.

Do not render arbitrary HTML from post bodies.

---

# 12. Performance

Requirements:

- Lazy-load images.
- Optimise media rendering.
- Use pagination or documented infinite scrolling.
- Avoid unnecessary re-renders.
- Split large routes where appropriate.
- Avoid oversized dependencies.
- Use efficient list rendering.
- Cancel stale search requests.
- Cache server data appropriately.
- Respect reduced-motion settings.

Set performance targets after measuring the application.

Initial goals:

- Lighthouse Performance: 90+ where practical.
- Lighthouse Accessibility: 95+.
- Lighthouse Best Practices: 95+.
- Lighthouse SEO: appropriate to public pages.

Do not compromise correctness to chase Lighthouse scores.

---

# 13. Testing Strategy

Testing is mandatory throughout implementation.

## 13.1 Unit tests

Test:

- Formatting utilities.
- Date and time rendering.
- Validation.
- API error parsing.
- State transitions.
- Feed filtering.
- Component behaviour.

## 13.2 Integration tests

Test:

- Authentication flows.
- API service methods.
- Feed loading.
- Post creation.
- Replies.
- Reactions.
- Bookmarks.
- Profile operations.
- Search.
- Notifications.

Use mocks only for isolated testing.

## 13.3 End-to-end tests

Use Playwright where appropriate.

Test:

1. Application loads.
2. Authentication works.
3. User can navigate the application.
4. Feed loads.
5. User can open a post.
6. User can compose a post.
7. User can interact with supported post actions.
8. User can view a profile.
9. Search works.
10. Settings work.
11. Mobile navigation works.
12. Error states render correctly.

Tests must reflect actual backend capabilities.

## 13.4 Visual regression

Where practical, capture screenshots of:

- Desktop feed.
- Mobile feed.
- Post detail.
- Profile.
- Composer.
- Explore.
- Settings.
- Authentication.

Review layout changes before merging major UI updates.

---

# 14. Development Workflow

Work in clearly defined milestones.

Do not attempt to build everything in one enormous implementation pass.

## Milestone 0 — Repository reconnaissance

Tasks:

- Inspect repository.
- Identify stack.
- Read integration documentation.
- Map backend capabilities.
- Identify existing reusable components.
- Document architecture.
- Identify missing API capabilities.

Deliverables:

- `docs/INTEGRATION_MAP.md`
- `docs/ARCHITECTURE.md`
- `docs/DESIGN_SYSTEM.md`

Acceptance criteria:

- Existing architecture understood.
- Backend capabilities verified.
- No invented endpoints.
- Implementation plan agreed internally before major changes.

## Milestone 1 — Design system and application shell

Tasks:

- Define tokens.
- Set typography.
- Create layout.
- Implement responsive navigation.
- Build reusable UI components.
- Implement theme handling.

Acceptance criteria:

- Responsive shell works.
- Navigation works.
- Visual identity is consistent.
- Keyboard accessibility is functional.

## Milestone 2 — Authentication

Tasks:

- Integrate documented authentication.
- Implement login.
- Implement registration if supported.
- Implement session handling.
- Implement logout.
- Implement protected routes.

Acceptance criteria:

- Real authentication works.
- Session behaviour follows documentation.
- Authentication errors are handled.
- No fake authentication remains in production.

## Milestone 3 — Feed and posts

Tasks:

- Feed service.
- Feed page.
- Post component.
- Composer.
- Post detail.
- Pagination.
- Supported post interactions.

Acceptance criteria:

- Feed loads from backend.
- Posts display correctly.
- Posting works.
- Errors are handled.
- No fabricated data appears in production.

## Milestone 4 — Profiles and social interactions

Tasks:

- Profiles.
- Follow/unfollow if supported.
- Replies.
- Bookmarks.
- Reactions.
- Reposts if supported.

Acceptance criteria:

- All implemented interactions use real documented contracts.
- Optimistic updates roll back on failure.
- Profiles render gracefully when fields are unavailable.

## Milestone 5 — Explore and notifications

Tasks:

- Search.
- Explore.
- Notifications.
- Read states.
- Notification preferences where supported.

Acceptance criteria:

- Search uses actual backend functionality.
- Notifications reflect actual backend data.
- Unsupported features are not presented as working.

## Milestone 6 — Settings and polish

Tasks:

- Account settings.
- Appearance.
- Privacy controls.
- Responsive refinements.
- Accessibility.
- Error handling.
- Empty states.

Acceptance criteria:

- All visible controls work.
- Layout works across target breakpoints.
- Accessibility issues are addressed.

## Milestone 7 — Testing and release preparation

Tasks:

- Unit tests.
- Integration tests.
- E2E tests.
- Build verification.
- Dependency audit.
- Performance review.
- Security review.
- Documentation updates.

Acceptance criteria:

- Production build passes.
- Tests pass.
- No known critical security issues.
- No placeholder controls presented as functional.
- Setup documentation is complete.

---

# 15. Git and Version Control Rules

The repository must be updated regularly.

Commit after every major milestone and meaningful implementation stage.

Do not wait until the entire application is complete.

Suggested branch:

`feature/murmur-frontend`

Suggested commit conventions:

```text
chore: inspect existing frontend architecture
docs: add integration capability map
feat: establish murmur design system
feat: implement responsive application shell
feat: integrate authentication
feat: implement chronological feed
feat: add post composer
feat: implement post detail and replies
feat: add profile pages
feat: implement bookmarks
feat: integrate search
feat: implement notifications
feat: add account settings
test: add frontend integration coverage
test: add end-to-end user journeys
perf: optimise feed rendering
docs: complete frontend deployment guide
```

Rules:

- Commit only coherent changes.
- Never commit secrets.
- Never commit `.env` files containing credentials.
- Ensure `.gitignore` is correct.
- Run tests before significant commits.
- Never force-push shared branches without explicit authorisation.
- Do not automatically make the repository public.
- Preserve existing remote configuration.
- Do not overwrite unrelated changes.

Before every major commit:

1. Review changed files.
2. Run relevant tests.
3. Run linting.
4. Run type checking.
5. Build the application.
6. Inspect the Git diff.
7. Commit.

Push after each completed major milestone if the remote repository is configured and authorised.

If a push fails, report the reason. Never silently claim it succeeded.

---

# 16. Environment Configuration

Use environment variables for deployment-specific configuration.

Example:

```env
VITE_API_BASE_URL=
VITE_APP_NAME=Murmur
```

These are examples only. Use the actual variables required by the integration documentation.

Rules:

- Provide `.env.example`.
- Never include real secrets.
- Validate required configuration at startup.
- Provide useful configuration errors.
- Document development and production configuration.

Do not assume that all backend configuration belongs in browser-visible variables.

---

# 17. Production Readiness

Before declaring the frontend complete, verify:

- [ ] Integration documentation read.
- [ ] Backend capability map complete.
- [ ] Architecture documented.
- [ ] Design system implemented.
- [ ] Responsive shell complete.
- [ ] Authentication integrated.
- [ ] Feed integrated.
- [ ] Composer integrated.
- [ ] Post interactions integrated.
- [ ] Profiles integrated.
- [ ] Search integrated where supported.
- [ ] Notifications integrated where supported.
- [ ] Bookmarks integrated where supported.
- [ ] Settings implemented where supported.
- [ ] Empty states implemented.
- [ ] Loading states implemented.
- [ ] Error states implemented.
- [ ] Accessibility reviewed.
- [ ] Security reviewed.
- [ ] Unit tests passing.
- [ ] Integration tests passing.
- [ ] E2E tests passing.
- [ ] Production build passing.
- [ ] Git history reviewed.
- [ ] Documentation updated.

---

# 18. Final Instructions to the Coding Agent

You are implementing Murmur, a personal social platform.

Do not treat this as a superficial Twitter/X reskin.

The central design requirement is that Murmur should feel calm, useful and comfortable to return to.

The user should be able to open the application, read a few posts, participate in a conversation, share an experiment and leave without feeling that they are missing something.

Build for people who enjoy interesting conversations, technical experimentation, personal projects and ordinary thoughts.

Do not optimise the product for addiction.

Do not introduce unnecessary engagement mechanics.

Do not invent backend capabilities.

Do not compromise the existing integration.

Do not leave broken or decorative controls.

Do not skip tests.

Do not silently ignore errors.

Do not replace working architecture without justification.

Keep the application modular, maintainable and documented.

**The guiding principle: Murmur is a place to speak when you have something to say, and a place to listen when you don't.**

Build it accordingly.
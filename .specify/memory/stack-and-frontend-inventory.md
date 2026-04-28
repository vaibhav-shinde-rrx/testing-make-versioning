# Stack and frontend inventory

This document describes the `frontend/` application and related repository artifacts as present in the codebase. It is not prescriptive.

## Stack

Dependencies from `frontend/package.json` (name, version, role):

- `@hookform/resolvers` - `^5.2.2` - Bridges `react-hook-form` with schema validators (used with Zod).
- `@radix-ui/react-avatar` - `^1.1.11` - Headless UI primitive for avatar.
- `@radix-ui/react-checkbox` - `^1.3.3` - Headless checkbox primitive.
- `@radix-ui/react-dialog` - `^1.1.15` - Headless dialog primitive.
- `@radix-ui/react-dropdown-menu` - `^2.1.16` - Headless dropdown menu primitive.
- `@radix-ui/react-label` - `^2.1.8` - Headless label primitive.
- `@radix-ui/react-radio-group` - `^1.3.8` - Headless radio group primitive.
- `@radix-ui/react-scroll-area` - `^1.2.10` - Headless scroll area primitive.
- `@radix-ui/react-select` - `^2.2.6` - Headless select primitive.
- `@radix-ui/react-separator` - `^1.1.8` - Headless separator primitive.
- `@radix-ui/react-slot` - `^1.2.4` - Slot composition utility used by shadcn-style components.
- `@radix-ui/react-tabs` - `^1.1.13` - Headless tabs primitive.
- `@radix-ui/react-tooltip` - `^1.2.8` - Headless tooltip primitive.
- `@tailwindcss/vite` - `^4.1.18` - Vite plugin for Tailwind CSS v4.
- `@tanstack/react-query` - `^5.90.21` - Async server-state for React.
- `@tanstack/react-query-devtools` - `^5.91.1` - React Query devtools UI.
- `@tanstack/react-router` - `^1.163.3` - File-based routing for React.
- `@tanstack/react-router-devtools` - `^1.163.3` - Router devtools UI.
- `@tanstack/react-table` - `^8.21.3` - Headless table logic (used with `DataTable`).
- `axios` - `1.13.5` - HTTP client used by the generated OpenAPI client.
- `class-variance-authority` - `^0.7.1` - Variant helper for component class APIs (`cva`).
- `clsx` - `^2.1.1` - Conditional `className` construction (used inside `cn()`).
- `form-data` - `4.0.5` - Multipart form support (dependency chain for login form data).
- `lucide-react` - `^0.563.0` - Icon components.
- `next-themes` - `^0.4.6` - `useTheme` from `next-themes` is imported in `src/components/ui/sonner.tsx`; app-wide theme state is in `src/components/theme-provider.tsx`.
- `react` - `^19.1.1` - UI library.
- `react-dom` - `^19.2.3` - React DOM renderer.
- `react-error-boundary` - `^6.0.0` - Error boundary utilities.
- `react-hook-form` - `^7.68.0` - Form state management.
- `react-icons` - `^5.5.0` - Additional icon set.
- `sonner` - `^2.0.7` - Toast notifications (wrapped by `components/ui/sonner.tsx`).
- `tailwind-merge` - `^3.4.0` - Merges Tailwind classes without conflicts (used in `cn()`).
- `tailwindcss` - `^4.2.1` - Tailwind CSS framework.
- `zod` - `^4.3.6` - Schema validation.

DevDependencies from `frontend/package.json`:

- `@biomejs/biome` - `^2.3.14` - Lint/format (`npm run lint`).
- `@hey-api/openapi-ts` - `0.73.0` - OpenAPI-to-TypeScript client generator (`npm run generate-client`).
- `@playwright/test` - `1.58.2` - E2E tests (`npm run test`).
- `@tanstack/router-devtools` - `^1.166.7` - Router devtools (package present alongside `@tanstack/react-router-devtools`).
- `@tanstack/router-plugin` - `^1.140.0` - Vite plugin that generates `routeTree.gen.ts`.
- `@types/node` - `^25.5.0` - TypeScript types for Node.
- `@types/react` - `^19.2.7` - TypeScript types for React.
- `@types/react-dom` - `^19.2.3` - TypeScript types for React DOM.
- `@vitejs/plugin-react-swc` - `^4.2.3` - Vite React plugin using SWC.
- `dotenv` - `^17.3.1` - Environment file loading (used in Playwright config).
- `tw-animate-css` - `^1.4.0` - CSS animation utilities imported from `index.css`.
- `typescript` - `^5.9.3` - TypeScript compiler.
- `vite` - `^7.3.0` - Dev server and bundler.

Root `package.json` additionally declares workspace `frontend` and scripts that delegate to the frontend package via `bun run --filter frontend`.

## Folder Structure

Tree of `frontend/src/` with one-line purpose per path (folders describe their contents; every file listed):

- `src/` - Application source root.
- `src/client/` - Generated and core OpenAPI TypeScript client.
- `src/client/core/` - Axios request helpers, `OpenAPI` config object, errors, interceptors types.
- `src/client/core/ApiError.ts` - Error type thrown on non-2xx API responses.
- `src/client/core/ApiRequestOptions.ts` - Internal request options typing.
- `src/client/core/ApiResult.ts` - Internal result typing.
- `src/client/core/CancelablePromise.ts` - Promise wrapper used by generated client.
- `src/client/core/OpenAPI.ts` - Default `OpenAPI` export (`BASE`, `TOKEN`, interceptors).
- `src/client/core/request.ts` - Executes HTTP requests using axios against `OpenAPI`.
- `src/client/index.ts` - Re-exports services, types, and `OpenAPI`.
- `src/client/schemas.gen.ts` - Generated JSON Schema artifacts.
- `src/client/sdk.gen.ts` - Generated `*Service` static classes for each API tag.
- `src/client/types.gen.ts` - Generated TypeScript types for operations and models.
- `src/components/` - React components grouped by feature or role.
- `src/components/Admin/` - Admin user management dialogs, table column defs, menus.
- `src/components/Common/` - Layout shell pieces, logo, data table wrapper, errors, not found.
- `src/components/Items/` - Item CRUD dialogs, columns, row actions.
- `src/components/Pending/` - Suspense fallbacks for items and users lists.
- `src/components/Sidebar/` - Application sidebar and navigation entries.
- `src/components/UserSettings/` - Tabs content for profile, password, account deletion.
- `src/components/ui/` - shadcn/ui-style primitives (Radix + Tailwind).
- `src/components/ui/alert.tsx` - Alert UI.
- `src/components/ui/avatar.tsx` - Avatar UI.
- `src/components/ui/badge.tsx` - Badge UI.
- `src/components/ui/button-group.tsx` - Button group UI.
- `src/components/ui/button.tsx` - Button UI.
- `src/components/ui/card.tsx` - Card UI.
- `src/components/ui/checkbox.tsx` - Checkbox UI.
- `src/components/ui/dialog.tsx` - Dialog UI.
- `src/components/ui/dropdown-menu.tsx` - Dropdown menu UI.
- `src/components/ui/form.tsx` - Form primitives integrated with `react-hook-form`.
- `src/components/ui/input.tsx` - Text input UI.
- `src/components/ui/label.tsx` - Label UI.
- `src/components/ui/loading-button.tsx` - Button with loading state.
- `src/components/ui/pagination.tsx` - Pagination UI.
- `src/components/ui/password-input.tsx` - Password field UI.
- `src/components/ui/select.tsx` - Select UI.
- `src/components/ui/separator.tsx` - Separator UI.
- `src/components/ui/sheet.tsx` - Sheet UI.
- `src/components/ui/sidebar.tsx` - Sidebar layout primitives used by `_layout.tsx`.
- `src/components/ui/skeleton.tsx` - Skeleton UI.
- `src/components/ui/sonner.tsx` - Toaster wrapper for Sonner.
- `src/components/ui/table.tsx` - Table UI.
- `src/components/ui/tabs.tsx` - Tabs UI.
- `src/components/ui/tooltip.tsx` - Tooltip UI.
- `src/components/theme-provider.tsx` - React context for theme + `document.documentElement` class toggling.
- `src/hooks/` - Custom hooks (`useAuth`, toasts, clipboard, mobile breakpoint).
- `src/lib/` - Library helpers (`cn` in `utils.ts`).
- `src/lib/utils.ts` - Exports `cn()` using `clsx` + `tailwind-merge`.
- `src/routes/` - TanStack Router file routes.
- `src/routes/__root.tsx` - Root route layout: head, outlet, devtools, not-found and error components.
- `src/routes/_layout.tsx` - Authenticated shell layout with sidebar; `beforeLoad` redirect to login.
- `src/routes/_layout/index.tsx` - Dashboard home route component.
- `src/routes/_layout/items.tsx` - Items page route with suspense query.
- `src/routes/_layout/settings.tsx` - User settings tabs route.
- `src/routes/_layout/admin.tsx` - Admin users route with superuser `beforeLoad` gate.
- `src/routes/login.tsx` - Login form route.
- `src/routes/signup.tsx` - Registration route module.
- `src/routes/recover-password.tsx` - Password recovery request route module.
- `src/routes/reset-password.tsx` - Password reset route module.
- `src/routeTree.gen.ts` - Generated route tree (TanStack Router plugin output).
- `src/index.css` - Tailwind import, `@theme inline` design tokens, `:root` / `.dark` CSS variables, base layer.
- `src/main.tsx` - Creates `QueryClient`, wires `OpenAPI.BASE` / `OpenAPI.TOKEN`, global 401/403 handler, `createRouter`, renders `RouterProvider` inside `ThemeProvider` and `QueryClientProvider`.
- `src/utils.ts` - `handleError` helper used with mutations/forms.
- `src/vite-env.d.ts` - Vite ambient types.

## Routing

Routes are defined by files under `src/routes/` and compiled into `src/routeTree.gen.ts`. The table lists full path, primary route component (function name in file), and protection.

| Full path | Route file | Component | Protected (auth) |
|-----------|------------|-----------|------------------|
| `/` | `_layout/index.tsx` | `Dashboard` | Yes - parent `_layout.tsx` `beforeLoad` requires `isLoggedIn()` |
| `/items` | `_layout/items.tsx` | `Items` | Yes - same parent |
| `/settings` | `_layout/settings.tsx` | `UserSettings` | Yes - same parent |
| `/admin` | `_layout/admin.tsx` | `Admin` | Yes - parent layout plus `beforeLoad` calls `UsersService.readUserMe()` and redirects non-`is_superuser` to `/` |
| `/login` | `login.tsx` | `Login` | No - public; redirects to `/` if already logged in |
| `/signup` | `signup.tsx` | `SignUp` | No - public; redirects to `/` if already logged in |
| `/recover-password` | `recover-password.tsx` | `RecoverPassword` | No |
| `/reset-password` | `reset-password.tsx` | `ResetPassword` | No |

`__root.tsx` defines the root outlet (no path segment); it is not a standalone page path.

## State Management

**Server state (TanStack Query):** `QueryClient` is created in `src/main.tsx` with `QueryCache` and `MutationCache` `onError` handlers that clear `access_token` and navigate to `/login` on `ApiError` with status 401 or 403. Data fetching uses `useQuery` / `useMutation` / `useSuspenseQuery` from `@tanstack/react-query`. Query functions call static methods on generated service classes from `@/client` (for example `UsersService.readUserMe`, `ItemsService.readItems`). Query keys used in code include `["currentUser"]`, `["items"]`, `["users"]`. `useAuth` registers `useQuery` for the current user with `enabled: isLoggedIn()`. List pages factor options into functions such as `getItemsQueryOptions()` returning `{ queryKey, queryFn }` and pass them to `useSuspenseQuery`. Mutations call service methods and use `queryClient.invalidateQueries` where coded (for example after sign-up).

**Client / UI state:** Local component state uses `useState` (for example `theme-provider.tsx` for theme and resolved theme). Forms use `react-hook-form` `useForm` where implemented (for example `login.tsx`). Theme uses React context (`ThemeProviderContext` in `theme-provider.tsx`). There is no global Redux/Zustand store in this tree.

**Concrete data-fetching pattern (excerpt from `src/hooks/useAuth.ts`):** `useQuery<UserPublic | null, Error>({ queryKey: ["currentUser"], queryFn: UsersService.readUserMe, enabled: isLoggedIn() })`.

## Component Patterns

**Typical page (`src/routes/_layout/items.tsx`):** Imports `useSuspenseQuery` and `createFileRoute` from TanStack libraries, Lucide icon, `Suspense`, generated `ItemsService`, shared `DataTable`, feature components (`AddItem`, `columns`, `PendingItems`). Exports `Route` via `createFileRoute("/_layout/items")` with `component` and `head` metadata. Defines `getItemsQueryOptions()` returning `queryFn` and `queryKey`. Inner component calls `useSuspenseQuery(getItemsQueryOptions())` and renders `DataTable` or empty state; outer `Items` composes header and `ItemsTable` wrapped in `Suspense` with `PendingItems` fallback.

**Typical shared component (`src/components/Common/Logo.tsx`):** Imports `Link` from `@tanstack/react-router`, `useTheme` from `@/components/theme-provider`, `cn` from `@/lib/utils`, static image imports from `/assets/images/...`. Declares props interface, function component with conditional rendering based on `resolvedTheme` and props (`variant`, `asLink`).

**Design system / shadcn:** `components.json` sets style `new-york`, `cssVariables: true`, `tailwind.css` = `src/index.css`, icon library `lucide`, aliases `@/components`, `@/components/ui`, `@/lib/utils`. UI primitives live under `src/components/ui/` and are consumed from routes and feature components (for example `Form`, `Input`, `LoadingButton`, `PasswordInput` on `login.tsx`; `Tabs` on `settings.tsx`; `Sidebar*` on `_layout.tsx`).

## API Layer

**Generation:** Script `npm run generate-client` runs `openapi-ts` using `openapi-ts.config.ts`. Config input is `./openapi.json` at the frontend root; output is `./src/client`. Plugins: `legacy/axios`, `@hey-api/sdk` (class services named `{{name}}Service`), `@hey-api/schemas` (json). `openapi.json` is listed in `frontend/.gitignore`; `frontend/README.md` describes copying OpenAPI JSON from the running backend into that file before generation.

**Runtime wiring:** `src/main.tsx` sets `OpenAPI.BASE = import.meta.env.VITE_API_URL` and `OpenAPI.TOKEN = async () => localStorage.getItem("access_token") || ""`.

**Example type-safe call:** `ItemsService.readItems({ skip: 0, limit: 100 })` returns `CancelablePromise<ItemsReadItemsResponse>` per `src/client/sdk.gen.ts` and `types.gen.ts`.

## Styling Approach

**Tailwind:** `vite.config.ts` registers `@tailwindcss/vite`. `src/index.css` contains `@import "tailwindcss";`, `@import "tw-animate-css";`, `@custom-variant dark (&:is(.dark *));`, an `@theme inline { ... }` block mapping `--color-*` and `--radius-*` to CSS variables, and `:root` / `.dark` blocks defining those variables (including sidebar and chart tokens). There is no separate `tailwind.config.js`; theme extension is CSS-first (Tailwind v4).

**Dark mode:** `ThemeProvider` in `src/components/theme-provider.tsx` adds `light` or `dark` class to `document.documentElement` (or follows system preference when theme is `system`). `main.tsx` passes `defaultTheme="dark"` and `storageKey="vite-ui-theme"`. `index.css` defines `.dark { ... }` variable overrides. `@custom-variant dark` targets `.dark` descendants.

**Conditional classes:** `cn(...inputs)` in `src/lib/utils.ts` combines `clsx` and `tailwindMerge`. Components pass `className` strings and variants into `cn()` (for example `Logo.tsx`).

## Auth Pattern

**Protected routes:** `src/routes/_layout.tsx` exports `Route` with `beforeLoad` that calls `isLoggedIn()` from `@/hooks/useAuth`; if false, `throw redirect({ to: "/login" })`. That wraps all `/_layout/*` URLs. `/admin` additionally checks the current user in `beforeLoad` via `UsersService.readUserMe()` and redirects non-superusers to `/`.

**Current user in components:** `useAuth()` returns `{ user, loginMutation, signUpMutation, logout }` where `user` comes from the `useQuery` described above. Example: `settings.tsx` uses `const { user: currentUser } = useAuth()`; `admin.tsx` uses `useAuth()` inside table content for `isCurrentUser`.

## Referenced repository artifacts (paths the user listed)

- **`.env`** (repository root): Referenced by `compose.yml` and `compose.override.yml` as `env_file` for services; supplies variables such as `POSTGRES_*`, `DOMAIN`, `SECRET_KEY`, `FIRST_SUPERUSER*`, `SMTP_*`, `STACK_NAME`, `DOCKER_IMAGE_*`, `TAG`, `SENTRY_DSN`, `CI`, etc. Values are not reproduced here.
- **`.gitattributes`**: Sets `* text=auto` and forces `*.sh` to `text eol=lf`.
- **`.gitignore`** (root): Ignores `.vscode/*` (with exception for `extensions.json`), `node_modules/`, Playwright report paths, `backend/test-results/`, `frontend/test-results/`, `/playwright-report/`, `/blob-report/`, `/playwright/.cache/`.
- **`compose.override.yml`**: Development overrides (Traefik `proxy`, published ports, `fastapi run --reload`, `docker compose watch` sync for backend, mailcatcher, playwright service, `VITE_API_URL` build args, `traefik-public` `external: false`).
- **`compose.traefik.yml`**: Standalone Traefik stack (ports 80/443, Let's Encrypt resolver, dashboard host rules, Docker provider, `traefik-public` external network, certificate volume).
- **`compose.yml`**: Primary stack (`db`, `adminer`, `prestart`, `backend`, `frontend`) with Traefik labels, healthchecks, `traefik-public` external network expected in production.
- **`deployment.md`**: Documents server prep, public Traefik setup, env vars, rsync deploy, GitHub Actions CD, domain/DNS expectations.
- **`development.md`**: Documents `docker compose watch`, local URLs and ports, Mailcatcher, swapping to local `bun run dev` / `fastapi dev`, `localhost.tiangolo.com` mode, relationship of compose files to `.env`.
- **Root `package.json`**: Workspace name `fastapi-full-stack-template`, workspace member `frontend`, scripts delegating to frontend via `bun run --filter frontend`.
- **Root `pyproject.toml`**: Declares uv workspace member `backend` only.
- **`backend/`**: Python application (`backend/app/`), Alembic, tests, Docker and shell scripts as enumerated in constitution section II.
- **`frontend/`**: This document's subject; enumerated completely below.
- **`hooks/post_gen_project.py`**: Cookiecutter post-generation script normalizing `**/*.sh` line endings to LF.
- **`img/`**: Contains `github-social-preview.svg` (glob listing in workspace).
- **`scripts/`**: `generate-client.sh`, `test.sh`, `test-local.sh`, `add_latest_release_date.py`.

---

## Complete enumeration of every file under `frontend/`

The file `frontend/openapi.json` is gitignored and is not required to be present in the working tree for the app to build; it is the generator input when running `generate-client`.

- `frontend/.dockerignore` - Docker build context ignore rules
- `frontend/.env` - Local environment variables for Vite/frontend
- `frontend/.gitignore` - Git ignore rules for frontend subtree
- `frontend/biome.json` - Biome linter/formatter configuration
- `frontend/components.json` - shadcn/ui CLI schema and path aliases
- `frontend/Dockerfile` - Production nginx-based frontend image build
- `frontend/Dockerfile.playwright` - Playwright test runner image build
- `frontend/index.html` - Vite HTML entry; mounts root div
- `frontend/nginx.conf` - Nginx server config inside frontend container
- `frontend/nginx-backend-not-found.conf` - Nginx snippet for backend-not-found handling
- `frontend/openapi-ts.config.ts` - @hey-api/openapi-ts generator configuration
- `frontend/package.json` - npm scripts and dependency manifest
- `frontend/playwright.config.ts` - Playwright test runner configuration
- `frontend/public/assets/images/fastapi-icon.svg` - Static asset served at URL path
- `frontend/public/assets/images/fastapi-icon-light.svg` - Static asset served at URL path
- `frontend/public/assets/images/fastapi-logo.svg` - Static asset served at URL path
- `frontend/public/assets/images/fastapi-logo-light.svg` - Static asset served at URL path
- `frontend/public/assets/images/favicon.png` - Static asset served at URL path
- `frontend/README.md` - Frontend-specific documentation
- `frontend/src/client/core/ApiError.ts` - OpenAPI TypeScript client runtime core
- `frontend/src/client/core/ApiRequestOptions.ts` - OpenAPI TypeScript client runtime core
- `frontend/src/client/core/ApiResult.ts` - OpenAPI TypeScript client runtime core
- `frontend/src/client/core/CancelablePromise.ts` - OpenAPI TypeScript client runtime core
- `frontend/src/client/core/OpenAPI.ts` - OpenAPI TypeScript client runtime core
- `frontend/src/client/core/request.ts` - OpenAPI TypeScript client runtime core
- `frontend/src/client/index.ts` - Re-exports generated client surface
- `frontend/src/client/schemas.gen.ts` - Generated JSON schemas
- `frontend/src/client/sdk.gen.ts` - Generated API service classes (axios)
- `frontend/src/client/types.gen.ts` - Generated request/response TypeScript types
- `frontend/src/components/Admin/AddUser.tsx` - Admin users UI component
- `frontend/src/components/Admin/columns.tsx` - Admin users UI component
- `frontend/src/components/Admin/DeleteUser.tsx` - Admin users UI component
- `frontend/src/components/Admin/EditUser.tsx` - Admin users UI component
- `frontend/src/components/Admin/UserActionsMenu.tsx` - Admin users UI component
- `frontend/src/components/Common/Appearance.tsx` - Shared layout or shell component
- `frontend/src/components/Common/AuthLayout.tsx` - Shared layout or shell component
- `frontend/src/components/Common/DataTable.tsx` - Shared layout or shell component
- `frontend/src/components/Common/ErrorComponent.tsx` - Shared layout or shell component
- `frontend/src/components/Common/Footer.tsx` - Shared layout or shell component
- `frontend/src/components/Common/Logo.tsx` - Shared layout or shell component
- `frontend/src/components/Common/NotFound.tsx` - Shared layout or shell component
- `frontend/src/components/Items/AddItem.tsx` - Items CRUD UI component
- `frontend/src/components/Items/columns.tsx` - Items CRUD UI component
- `frontend/src/components/Items/DeleteItem.tsx` - Items CRUD UI component
- `frontend/src/components/Items/EditItem.tsx` - Items CRUD UI component
- `frontend/src/components/Items/ItemActionsMenu.tsx` - Items CRUD UI component
- `frontend/src/components/Pending/PendingItems.tsx` - Loading/skeleton UI for suspense
- `frontend/src/components/Pending/PendingUsers.tsx` - Loading/skeleton UI for suspense
- `frontend/src/components/Sidebar/AppSidebar.tsx` - App sidebar navigation UI
- `frontend/src/components/Sidebar/Main.tsx` - App sidebar navigation UI
- `frontend/src/components/Sidebar/User.tsx` - App sidebar navigation UI
- `frontend/src/components/theme-provider.tsx` - Theme context; light/dark/system + DOM class
- `frontend/src/components/ui/alert.tsx` - shadcn/Radix UI primitive component
- `frontend/src/components/ui/avatar.tsx` - shadcn/Radix UI primitive component
- `frontend/src/components/ui/badge.tsx` - shadcn/Radix UI primitive component
- `frontend/src/components/ui/button.tsx` - shadcn/Radix UI primitive component
- `frontend/src/components/ui/button-group.tsx` - shadcn/Radix UI primitive component
- `frontend/src/components/ui/card.tsx` - shadcn/Radix UI primitive component
- `frontend/src/components/ui/checkbox.tsx` - shadcn/Radix UI primitive component
- `frontend/src/components/ui/dialog.tsx` - shadcn/Radix UI primitive component
- `frontend/src/components/ui/dropdown-menu.tsx` - shadcn/Radix UI primitive component
- `frontend/src/components/ui/form.tsx` - shadcn/Radix UI primitive component
- `frontend/src/components/ui/input.tsx` - shadcn/Radix UI primitive component
- `frontend/src/components/ui/label.tsx` - shadcn/Radix UI primitive component
- `frontend/src/components/ui/loading-button.tsx` - shadcn/Radix UI primitive component
- `frontend/src/components/ui/pagination.tsx` - shadcn/Radix UI primitive component
- `frontend/src/components/ui/password-input.tsx` - shadcn/Radix UI primitive component
- `frontend/src/components/ui/select.tsx` - shadcn/Radix UI primitive component
- `frontend/src/components/ui/separator.tsx` - shadcn/Radix UI primitive component
- `frontend/src/components/ui/sheet.tsx` - shadcn/Radix UI primitive component
- `frontend/src/components/ui/sidebar.tsx` - shadcn/Radix UI primitive component
- `frontend/src/components/ui/skeleton.tsx` - shadcn/Radix UI primitive component
- `frontend/src/components/ui/sonner.tsx` - shadcn/Radix UI primitive component
- `frontend/src/components/ui/table.tsx` - shadcn/Radix UI primitive component
- `frontend/src/components/ui/tabs.tsx` - shadcn/Radix UI primitive component
- `frontend/src/components/ui/tooltip.tsx` - shadcn/Radix UI primitive component
- `frontend/src/components/UserSettings/ChangePassword.tsx` - User settings tab content component
- `frontend/src/components/UserSettings/DeleteAccount.tsx` - User settings tab content component
- `frontend/src/components/UserSettings/DeleteConfirmation.tsx` - User settings tab content component
- `frontend/src/components/UserSettings/UserInformation.tsx` - User settings tab content component
- `frontend/src/hooks/useAuth.ts` - React hook module
- `frontend/src/hooks/useCopyToClipboard.ts` - React hook module
- `frontend/src/hooks/useCustomToast.ts` - React hook module
- `frontend/src/hooks/useMobile.ts` - React hook module
- `frontend/src/index.css` - Global Tailwind v4 theme tokens and base styles
- `frontend/src/lib/utils.ts` - cn() helper merging clsx + tailwind-merge
- `frontend/src/main.tsx` - React root; OpenAPI, QueryClient, router, theme
- `frontend/src/routes/__root.tsx` - TanStack Router file route module
- `frontend/src/routes/_layout.tsx` - TanStack Router file route module
- `frontend/src/routes/_layout/admin.tsx` - TanStack Router file route module
- `frontend/src/routes/_layout/index.tsx` - TanStack Router file route module
- `frontend/src/routes/_layout/items.tsx` - TanStack Router file route module
- `frontend/src/routes/_layout/settings.tsx` - TanStack Router file route module
- `frontend/src/routes/login.tsx` - TanStack Router file route module
- `frontend/src/routes/recover-password.tsx` - TanStack Router file route module
- `frontend/src/routes/reset-password.tsx` - TanStack Router file route module
- `frontend/src/routes/signup.tsx` - TanStack Router file route module
- `frontend/src/routeTree.gen.ts` - TanStack Router autogenerated route tree
- `frontend/src/utils.ts` - Shared helpers (e.g. error handling for forms)
- `frontend/src/vite-env.d.ts` - Vite client type references
- `frontend/tests/admin.spec.ts` - Playwright E2E spec
- `frontend/tests/auth.setup.ts` - Playwright project that saves authenticated storage state
- `frontend/tests/config.ts` - Playwright base URL and shared constants
- `frontend/tests/items.spec.ts` - Playwright E2E spec
- `frontend/tests/login.spec.ts` - Playwright E2E spec
- `frontend/tests/reset-password.spec.ts` - Playwright E2E spec
- `frontend/tests/sign-up.spec.ts` - Playwright E2E spec
- `frontend/tests/user-settings.spec.ts` - Playwright E2E spec
- `frontend/tests/utils/mailcatcher.ts` - Playwright test utility/helper
- `frontend/tests/utils/privateApi.ts` - Playwright test utility/helper
- `frontend/tests/utils/random.ts` - Playwright test utility/helper
- `frontend/tests/utils/user.ts` - Playwright test utility/helper
- `frontend/tsconfig.build.json` - TypeScript compiler options
- `frontend/tsconfig.json` - TypeScript compiler options
- `frontend/tsconfig.node.json` - TypeScript compiler options
- `frontend/vite.config.ts` - Vite bundler config (React SWC, TanStack Router, Tailwind)


# dharmaro

Initial monorepo scaffold for the `dharmaro` project using `pnpm` workspaces.

## Structure

```text
dharmaro/
|-- apps/
|   |-- web/      # Nuxt 3 app
|   `-- admin/    # Nuxt 3 app
|-- packages/
|   |-- ui/       # Shared UI package
|   `-- shared/   # Shared utilities/types package
`-- server/       # Node.js + Express API server
```

## Requirements

- Node.js 20+
- pnpm 10+
- MongoDB

## Install

```bash
pnpm install
```

## Run

Start the web app:

```bash
pnpm dev:web
```

Start the admin app:

```bash
pnpm dev:admin
```

Start the API server:

```bash
pnpm dev:server
```

## Notes

- MongoDB is planned as the database for this project, but no database connection or business logic is implemented yet.
- `packages/ui` and `packages/shared` are included as workspace packages for future shared code.
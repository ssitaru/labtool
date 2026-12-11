# labtool

## Install

Create the database schema (create the database ```labtool``` first)

```sh
mysql -u root -D labtool -p < schema.sql
```

To recreate this project with the same configuration:

```sh
# recreate this project
npx sv@1.9.0 create --template minimal --no-types --install npm labtool
```

## Running

Add features to your project with `sv add`:

```sh
npx sv add
```

For example, to add Tailwind CSS:

```sh
npx sv add tailwindcss
```
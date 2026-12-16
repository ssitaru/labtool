# labtool

## Install

Create the database schema (create the database ```labtool``` first)

```sh
mysql -u root -D labtool -p < schema.sql
```

Optionally, insert testdata

```sh
mysql -u root -D labtool -p < testdata.sql
```

## Running
```sh
npm run dev
```

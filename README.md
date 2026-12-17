# labtool
## Prerequisites
- node v20+ (my version v24.21.0)
- mysql/mariadb (my version 11.8.6-MariaDB-0+deb13u1)

## Install

1. Create the database schema (create the database ```labtool``` first)

```sh
mysql -u root -D labtool -p < schema.sql
```

2. Optionally, insert testdata

```sh
mysql -u root -D labtool -p < testdata.sql
```

3. Install all  required node libraries
```sh
npm i
```

4. Copy ```.env.example```  to ```.env```  and edit the database URL to match your setup.

## Running
To test (dev server):
```sh
npm run dev
```

For production, build using
 ```sh
 npm run build
 ``` 
 
 Preview using 
 ```sh
 npm run preview
 ```
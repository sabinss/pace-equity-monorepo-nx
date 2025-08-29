## Husky setup

- npm i --save-dev husky lint-staged (this allow to apply only for the code chages)
- initizlize husky with npx husky init

Note: You make changes → Try to commit → Magic happens → Code gets cleaned → Commit succeeds

## Config setup for reading .env file

- npm i --save @nestjs/config

## Authentication setup

- npm i @nestjs/jwt --save
- npm i @types/bcrypt -D
- nest g module iam
- nest g service iam/hashing
- nest g service iam/hashing/bcrypt --flat
- nest g service iam/authentication
- nest g class iam/authentication/dto/sign-in.dto --no-spec
- nest g class iam/authentication/dto/sign-up.dto --no-spec
- npm i class-validator class-transformer

## JWT setup

- npm i @nestjs/jwt
  Note: To get strong secret key , generate from https://randomkeygen.com/

# To run auth app

nx serve auth

2  nx generate-types auth  
 = it generate types from the schema and store in location defined in output schema.prisma

# Note:

1. when we build auth before build we want to make sure that generate types is runned

## commands

nx generate @nx/js:library
npx nx g @nx/nest:application <app-name> = generate new server

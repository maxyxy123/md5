# GraphQL advanced lab
Run Docker Desktop, then `docker compose up -d --wait`, `npm install`, `npm run start:dev`. Open http://localhost:3000/graphql.

## 1. Enum
Open generated schema.gql and capture ProductStatus.
## 2. Nested input
mutation { createOrder(input:{items:[{productId:1,quantity:2},{productId:2,quantity:3}]}) { id items { productId quantity } } }
## 3. Union
query { search { __typename ... on Post { id title } ... on User { id name } } }
## 4. Scalar
mutation { validateEmail(email:"invalid-email") }
## 5. DataLoader
query { posts { id title author { id name } } }
Expected 2 SELECT statements after startup. Compare with:
query { postsWithoutLoader { id title author(batch:false) { id name } } }
Expected 101 SELECT statements. Capture terminal separately for each query.
## 6. Subscription
Tab A: subscription { productCreated { id name status } }
Tab B: mutation { createProduct(name:"Laptop",status:IN_STOCK) { id name status } }
Capture tab A receiving the event. Legacy transport is enabled for Playground compatibility alongside graphql-ws. Products/orders and PubSub are in-memory demo data. PostgreSQL stores posts/users. Local lab only; database credentials and synchronize are not production settings.

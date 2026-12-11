import TerminusClient, { WOQL, WOQLClient } from "@terminusdb/terminusdb-client";

const client = new WOQLClient(
    "http://localhost:6363",
    { user: "lawrencejob", key: "milk" }
);

client.organization("situ");
client.db("situ_universities");

console.log(await client.query(WOQL.all("institution/university-of-sussex-sample")));
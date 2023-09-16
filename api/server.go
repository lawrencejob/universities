package main

import (
	"fmt"

	"github.com/hashicorp/go-memdb"
)

const defaultPort = "8080"

func main() {

	schema := &memdb.DBSchema{
		Tables: map[string]*memdb.TableSchema{
			"university": {
				Name: "university",
				Indexes: map[string]*memdb.IndexSchema{
					"id": {
						Name:    "id",
						Unique:  true,
						Indexer: &memdb.StringFieldIndex{Field: "Id"},
					},
				},
			},
			"city": {
				Name: "city",
				Indexes: map[string]*memdb.IndexSchema{
					"id": {
						Name:    "id",
						Unique:  true,
						Indexer: &memdb.StringFieldIndex{Field: "Id"},
					},
				},
			},
		},
	}

	db, err := memdb.NewMemDB(schema)
	if err != nil {
		panic(err)
	}

	txn := db.Txn(true)

	readInUniversityFiles(txn)

	txn.Commit()

	txn = db.Txn(false)
	defer txn.Abort()

	single, err := txn.First("university", "id", "university-of-sussex")
	if err != nil {
		panic(err)
	}

	fmt.Println(single)

	// port := os.Getenv("PORT")
	// if port == "" {
	// 	port = defaultPort
	// }

	// srv := handler.NewDefaultServer(graph.NewExecutableSchema(graph.Config{Resolvers: &graph.Resolver{}}))

	// http.Handle("/", playground.Handler("GraphQL playground", "/query"))
	// http.Handle("/query", srv)

	// log.Printf("connect to http://localhost:%s/ for GraphQL playground", port)
	// log.Fatal(http.ListenAndServe(":"+port, nil))
}

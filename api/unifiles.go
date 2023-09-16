package main

import (
	"encoding/json"
	"io"
	"os"
	"path/filepath"

	"github.com/hashicorp/go-memdb"
)

type UniversityFile struct {
	Id                    string   `json:"id"`
	Name                  string   `json:"name"`
	AlternativeNames      []string `json:"alternativeNames"`
	Web                   string   `json:"web"`
	approximatePopulation uint     `json:"approximatePopulation"`
	NormalisedRanking     uint     `json:"normalisedRanking"`
	ModesOfStudy          []string `json:"modesOfStudy"`
	City                  string   `json:"city"`
	UKPRN                 string   `json:"UKPRN"`
	CampusType            string   `json:"campusType"`
	Region                []string `json:"region"`
	NearestCity           string   `json:"nearestCity"`
	CountryIsoAlpha3      string   `json:"countryIsoAlpha3"`
	Address               string   `json:"address"`
	Email                 string   `json:"email"`
	Curated               string   `json:"curated"`
	Scraped               string   `json:"scraped"`
	Score                 int      `json:"score"`
	WeatherSummary        string   `json:"weatherSummary"`
	Vibe                  string   `json:"vibe"`
	Facts                 []string `json:"facts"`
	Campuses              []struct {
		Id   string `json:"id"`
		Name string `json:"name"`
	} `json:"campuses"`
	Airports []struct {
		Iata string `json:"iata"`
		Name string `json:"name"`
	} `json:"airports"`
}

func readInUniversityFiles(txn *memdb.Txn) error {
	// Load universities data from multiple JSON files
	universitiesPattern := "../universities/*/*.json"

	universityFiles, err := filepath.Glob(universitiesPattern)
	if err != nil {
		return err
	}

	insertCount := 0

	for _, universityPath := range universityFiles {

		universityFile, err := os.Open(universityPath)
		if err != nil {
			return err
		}
		defer universityFile.Close()

		universityBytes, err := io.ReadAll(universityFile)
		if err != nil {
			return err
		}

		var university UniversityFile
		err = json.Unmarshal(universityBytes, &university)
		if err != nil {
			return err
		}

		if err := txn.Insert("university", &university); err != nil {
			return err
		}

		insertCount++

	}

	println(insertCount)

	return nil
}

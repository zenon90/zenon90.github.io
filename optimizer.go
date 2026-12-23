package main

import (
	"fmt"
	"io/fs"
	"os"
	"path/filepath"
	"regexp"
	"strings"
)

func minifyHTML(content string) string {
	reComments := regexp.MustCompile(`(?s)<!--.*?-->`)
	content = reComments.ReplaceAllString(content, "")
	lines := strings.Split(content, "
")
	var out []string
	for _, line := range lines {
		trimmed := strings.TrimSpace(line)
		if trimmed != "" {
			out = append(out, trimmed)
		}
	}
	return strings.Join(out, " ")
}

func minifyCSS(content string) string {
	reComments := regexp.MustCompile(`(?s)/\*.*?\*/`)
	content = reComments.ReplaceAllString(content, "")
	reSpaces := regexp.MustCompile(`\s+`)
	content = reSpaces.ReplaceAllString(content, " ")
	replacer := strings.NewReplacer(
		" {", "{",
		"{ ", "{",
		" }", "}",
		"} ", "}",
		": ", ":",
		"; ", ";",
		", ", ",",
	)
	return strings.TrimSpace(replacer.Replace(content))
}

func main() {
	root := "."
	count := 0

	err := filepath.WalkDir(root, func(path string, d fs.DirEntry, err error) error {
		if err != nil {
			return err
		}
		if d.IsDir() {
			name := d.Name()
			if name == ".git" || name == "node_modules" || name == "fonts" {
				return filepath.SkipDir
			}
			return nil
		}

		ext := strings.ToLower(filepath.Ext(path))
		if ext != ".html" && ext != ".css" {
			return nil
		}

		raw, readErr := os.ReadFile(path)
		if readErr != nil {
			return readErr
		}

		original := string(raw)
		var optimized string
		if ext == ".html" {
			optimized = minifyHTML(original)
		} else {
			optimized = minifyCSS(original)
		}

		if len(optimized) < len(original) {
			writeErr := os.WriteFile(path, []byte(optimized), 0644)
			if writeErr != nil {
				return writeErr
			}
			count++
			fmt.Printf("Optimized: %s (%d -> %d bytes)
", path, len(original), len(optimized))
		}
		return nil
	})

	if err != nil {
		fmt.Println("Error:", err)
		os.Exit(1)
	}
	fmt.Printf("Completed optimization for %d files.
", count)
}

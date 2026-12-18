.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1697 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1697 demo
grafico:
	./bin/ara1697 grafico assets/grafico.svg
serve:
	./bin/ara1697 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1697 grafico assets/.grafico-check.svg
	diff assets/grafico.svg assets/.grafico-check.svg
	rm -f assets/.grafico-check.svg
	./bin/ara1697 demo > /dev/null
	./bin/ara1697 track exemplo/replications.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__

import { Result } from "./index"

describe("Result", () => {
	it.each([
		{ value: { status: 200 }, expected: true },
		{ value: null, expected: false },
		{ value: { status: "200" }, expected: false },
		{ value: { status: 200, header: { eTag: "etag" } }, expected: true },
		{ value: { status: 200, header: { eTag: 1 } }, expected: false }
	])("is", ({ value, expected }) => {
		expect(Result.is(value)).toBe(expected)
	})

	it.each([
		{ value: { status: 200, body: "body" }, expected: true },
		{ value: { status: 200, body: null }, expected: false }
	])("hasBody", ({ value, expected }) => {
		expect(Result.hasBody(value)).toBe(expected)
	})

	it.each([
		{ value: { status: 200, body: "body" }, fallback: "fallback", expected: "body" },
		{ value: { status: 200 }, fallback: "fallback", expected: "fallback" }
	])("getBody", ({ value, fallback, expected }) => {
		expect(Result.getBody(value, fallback)).toBe(expected)
	})
})

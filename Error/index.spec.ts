import { Error as GracelyError } from "../index"

describe("Error", () => {
	it.each([
		{ value: null, expected: false },
		{ value: {}, expected: false },
		{ value: { status: 400, type: 1 }, expected: false },
		{ value: { status: 400, type: "bad request", error: 1 }, expected: false },
		{ value: { status: 399, type: "bad request" }, expected: false },
		{ value: { status: 400, type: "bad request" }, expected: true },
		{ value: { status: 500, type: "failure", error: "failed" }, expected: true }
	])("is", ({ value, expected }) => expect(GracelyError.is(value)).toBe(expected))
})

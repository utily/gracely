import { success } from "../index"

describe("success", () => {
	it.each([
		{ value: success.ok("body", "etag"), is: success.ok.is },
		{ value: success.created("body", "etag"), is: success.created.is },
		{ value: success.noContent(), is: success.noContent.is }
	])("is", ({ value, is }) => {
		expect(is(value)).toBe(true)
	})

	it("created", () =>
		expect(success.created("body", "etag")).toEqual({ status: 201, body: "body", header: { eTag: "etag" } }))

	it.each([
		{ value: null, is: success.ok.is },
		{ value: { status: 201, body: "body" }, is: success.ok.is },
		{ value: { status: 200, body: null }, is: success.ok.is },
		{ value: { status: 200, body: "body" }, is: success.created.is },
		{ value: { status: 201, body: null }, is: success.created.is },
		{ value: { status: 200, body: "body" }, is: success.created.is },
		{ value: null, is: success.noContent.is },
		{ value: { status: 200 }, is: success.noContent.is }
	])("is rejects unrelated values", ({ value, is }) => {
		expect(is(value)).toBe(false)
	})
})

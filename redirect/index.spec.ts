import { redirect } from "../index"

describe("redirect", () => {
	it.each([
		{ value: redirect.found("/target"), is: redirect.found.is },
		{ value: redirect.permanent("/target"), is: redirect.permanent.is },
		{ value: redirect.notModified("etag"), is: redirect.notModified.is },
		{ value: redirect.post("/target", { name: "value" }), is: redirect.post.is }
	])("is", ({ value, is }) => {
		expect(is(value)).toBe(true)
	})

	it.each([
		{ value: null, is: redirect.found.is },
		{ value: null, is: redirect.permanent.is },
		{ value: null, is: redirect.notModified.is },
		{ value: null, is: redirect.post.is },
		{ value: { status: 302 }, is: redirect.permanent.is },
		{ value: { status: 304 }, is: redirect.notModified.is },
		{ value: { status: 302 }, is: redirect.post.is },
		{ value: { status: 200 }, is: redirect.found.is },
		{ value: { status: 200 }, is: redirect.permanent.is },
		{ value: { status: 304, header: null }, is: redirect.notModified.is },
		{ value: { status: 304, header: { eTag: 1 } }, is: redirect.notModified.is }
	])("is rejects unrelated values", ({ value, is }) => {
		expect(is(value)).toBe(false)
	})
})

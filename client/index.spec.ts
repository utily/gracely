import { gracely } from "../index"

describe("client", () => {
	it("missing query argument", () => {
		const e: gracely.client.MissingQueryArgument = gracely.client.missingQueryArgument(
			"argument",
			"string",
			"description of argument"
		)
		expect({ ...e, response: undefined }).toEqual({
			status: 400,
			type: "missing query argument",
			argument: { name: "argument", type: "string", description: "description of argument" },
			response: undefined
		})
	})
	it("missing property w/ description", () => {
		const e = gracely.client.missingProperty("property", "string", "description of property")
		expect({ ...e, response: undefined }).toEqual({
			status: 400,
			type: "missing property",
			content: { property: "property", type: "string", description: "description of property" },
			response: undefined
		})
	})
	it("missing property w/ object", () => {
		const e = gracely.client.missingProperty("property", "string", { url: "http://example.com", key: "abcdef" })
		expect({ ...e, response: undefined }).toEqual({
			status: 400,
			type: "missing property",
			content: { property: "property", type: "string", url: "http://example.com", key: "abcdef" },
			response: undefined
		})
	})
	it.each([
		[gracely.client.flawedContent(false), gracely.client.FlawedContent.is],
		[gracely.client.flawedContent({ type: "test" }), gracely.client.FlawedContent.is],
		[
			gracely.client.flawedContent(
				{
					type: "test",
					property: "test2",
					condition: "isNotTest?",
					flaws: [gracely.client.flawedContent({ type: "test", property: "test2" })]
				},
				"error"
			),
			gracely.client.FlawedContent.is
		],
		[gracely.client.invalidContent("type", "description"), gracely.client.InvalidContent.is],
		[gracely.client.invalidContent("type", "description", "details"), gracely.client.InvalidContent.is],
		[gracely.client.invalidContent("type", "description", { details: "test" }), gracely.client.InvalidContent.is],
		[
			gracely.client.invalidContent("type", "description", { details: "test" }, "error"),
			gracely.client.InvalidContent.is
		],
		[
			gracely.client.invalidPathArgument("pattern", "name", "type", "description"),
			gracely.client.InvalidPathArgument.is
		],
		[
			gracely.client.invalidPathArgument("pattern", "name", "type", "description", "error"),
			gracely.client.InvalidPathArgument.is
		],
		[gracely.client.invalidQueryArgument("name", "type", "description"), gracely.client.InvalidQueryArgument.is],
		[
			gracely.client.invalidQueryArgument("name", "type", "description", "error"),
			gracely.client.InvalidQueryArgument.is
		],
		[gracely.client.malformedContent("property", "type", "description"), gracely.client.MalformedContent.is],
		[
			gracely.client.malformedContent("property", "type", "description", { details: "test" }),
			gracely.client.MalformedContent.is
		],
		[
			gracely.client.malformedContent("property", "type", "description", { details: "test" }, "error"),
			gracely.client.MalformedContent.is
		],
		[gracely.client.methodNotAllowed(gracely.client.MethodNotAllowed.methods), gracely.client.MethodNotAllowed.is],
		[
			gracely.client.methodNotAllowed([...gracely.client.MethodNotAllowed.methods], "error"),
			gracely.client.MethodNotAllowed.is
		],
		[gracely.client.missingProperty("property", "type", "description", "error"), gracely.client.MissingProperty.is],
		[
			gracely.client.missingProperty("property", "type", { description: "1", property2: "2" }),
			gracely.client.MissingProperty.is
		],
		[
			gracely.client.missingProperty("property", "type", { description: "1", property2: "2" }, "error"),
			gracely.client.MissingProperty.is
		],
		[gracely.client.missingQueryArgument("name", "type", "description"), gracely.client.MissingQueryArgument.is],
		[
			gracely.client.missingQueryArgument("name", "type", "description", "error"),
			gracely.client.MissingQueryArgument.is
		],
		[gracely.client.notFound(), gracely.client.NotFound.is],
		[gracely.client.notFound("error"), gracely.client.NotFound.is],
		[gracely.client.unauthorized(), gracely.client.Unauthorized.is],
		[gracely.client.unauthorized("don't show why"), gracely.client.Unauthorized.is],
		[gracely.client.conflict("reason"), gracely.client.Conflict.is],
		[gracely.client.conflict("reason", "error"), gracely.client.Conflict.is]
	])("client errors create and is tests", (error: gracely.Error, is: (value: any) => boolean) => {
		expect(is(error)).toBeTruthy()
	})
	it("unauthorized", () => {
		expect(gracely.client.unauthorized("don't show why")).toEqual({
			status: 401,
			type: "not authorized",
			error: "don't show why"
		})
	})
	it("unauthorized response options testing is it correct?", () => {
		expect(gracely.client.unauthorized("basic")).toEqual({
			status: 401,
			type: "not authorized",
			header: { wwwAuthenticate: "Basic" }
		})
		expect(gracely.client.unauthorized("basic", {})).toEqual({
			status: 401,
			type: "not authorized",
			header: { wwwAuthenticate: "Basic" }
		})
		expect(gracely.client.unauthorized("basic", { realm: "" })).toEqual({
			status: 401,
			type: "not authorized",
			header: { wwwAuthenticate: "Basic realm=" }
		})
	})
	it("unauthorized response options testing", () => {
		expect(gracely.client.unauthorized("basic", null as any)).toEqual({
			status: 401,
			type: "not authorized",
			header: { wwwAuthenticate: "Basic" }
		})
		expect(gracely.client.unauthorized("basic", { realm: "unicorn" })).toEqual({
			status: 401,
			type: "not authorized",
			header: { wwwAuthenticate: "Basic realm=unicorn" }
		})
		expect(gracely.client.unauthorized("basic", { realm: "unicorn", charset: "UTF-8" })).toEqual({
			status: 401,
			type: "not authorized",
			header: { wwwAuthenticate: "Basic realm=unicorn, charset=UTF-8" }
		})
		expect(gracely.client.unauthorized("basic", { charset: "UTF-8" })).toEqual({
			status: 401,
			type: "not authorized",
			header: { wwwAuthenticate: "Basic charset=UTF-8" }
		})
	})
	it("missing header", () => {
		expect(gracely.client.missingHeader("If-Match", "Header If-Match is required for this resource.")).toEqual({
			status: 400,
			type: "missing header",
			content: { header: "If-Match", description: "Header If-Match is required for this resource." }
		})
	})
	it("malformed header", () => {
		expect(gracely.client.malformedHeader("If-Match", "Expected value to be a date.")).toEqual({
			status: 400,
			type: "malformed header",
			content: { header: "If-Match", description: "Expected value to be a date." }
		})
	})
	it("entity tag mismatch", () => {
		expect(gracely.client.entityTagMismatch("Expected etag to be a date.")).toEqual({
			status: 412,
			type: "entity tag mismatch",
			content: { description: "Expected etag to be a date." }
		})
	})
	it("forbidden", () => {
		expect(gracely.client.forbidden("Not allowed.")).toEqual({ status: 403, type: "forbidden", reason: "Not allowed." })
	})
	it("conflict", () => {
		expect(gracely.client.conflict("2fa already configured")).toEqual({
			status: 409,
			type: "conflict",
			reason: "2fa already configured"
		})
	})
	it.each([
		null,
		{},
		{ status: 413, type: "entity tag mismatch", content: { description: "description" } },
		{ status: 412, type: "wrong", content: { description: "description" } },
		{ status: 412, type: "entity tag mismatch", content: null },
		{ status: 412, type: "entity tag mismatch", content: { description: 1 } },
		{ status: 412, type: "entity tag mismatch", content: { description: "description" }, error: 1 },
		{ status: 412, type: "entity tag mismatch", content: { description: "description" }, header: { eTag: 1 } }
	])("entity tag mismatch rejects invalid values", value =>
		expect(gracely.client.EntityTagMismatch.is(value)).toBe(false)
	)
	it.each([
		null,
		{},
		{ status: 402, type: "forbidden" },
		{ status: 403, type: "wrong" },
		{ status: 403, type: "forbidden", reason: 1 },
		{ status: 403, type: "forbidden", error: 1 },
		{ status: 403, type: "forbidden", header: { eTag: 1 } }
	])("forbidden rejects invalid values", value => expect(gracely.client.Forbidden.is(value)).toBe(false))
	it.each([
		null,
		{},
		{ status: 401, type: "missing header", content: { header: "If-Match", description: "description" } },
		{ status: 400, type: "wrong", content: { header: "If-Match", description: "description" } },
		{ status: 400, type: "missing header", content: null },
		{ status: 400, type: "missing header", content: { header: 1, description: "description" } },
		{ status: 400, type: "missing header", content: { header: "If-Match", description: 1 } },
		{
			status: 400,
			type: "missing header",
			content: { header: "If-Match", description: "description" },
			header: { eTag: 1 }
		}
	])("missing header rejects invalid values", value => expect(gracely.client.MissingHeader.is(value)).toBe(false))
	it.each([
		null,
		{},
		{ status: 401, type: "malformed header", content: { header: "If-Match", description: "description" } },
		{ status: 400, type: "wrong", content: { header: "If-Match", description: "description" } },
		{ status: 400, type: "malformed header", content: null },
		{ status: 400, type: "malformed header", content: { header: 1, description: "description" } },
		{ status: 400, type: "malformed header", content: { header: "If-Match", description: 1 } },
		{
			status: 400,
			type: "malformed header",
			content: { header: "If-Match", description: "description" },
			header: { eTag: 1 }
		}
	])("malformed header rejects invalid values", value => expect(gracely.client.MalformedHeader.is(value)).toBe(false))
	it.each([
		{ name: "null", value: null },
		{ name: "empty object", value: {} },
		{ name: "wrong status", value: { status: 402, type: "not authorized" } },
		{ name: "wrong type", value: { status: 401, type: "wrong" } },
		{ name: "invalid error", value: { status: 401, type: "not authorized", error: 1 } },
		{ name: "string header", value: { status: 401, type: "not authorized", header: "basic" } },
		{
			name: "invalid authenticate header",
			value: { status: 401, type: "not authorized", header: { wwwAuthenticate: 1 } }
		}
	])("unauthorized rejects $name", ({ value }) => expect(gracely.client.Unauthorized.is(value)).toBe(false))
})

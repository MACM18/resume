import assert from "node:assert/strict";
import test from "node:test";
import { getUploadAclOptions } from "../lib/storage-upload-options";

test("omits object ACLs by default for bucket-managed access policies", () => {
  assert.deepEqual(getUploadAclOptions(undefined), {});
  assert.deepEqual(getUploadAclOptions("  "), {});
});

test("supports explicit ACLs for providers that require them", () => {
  assert.deepEqual(getUploadAclOptions("public-read"), { ACL: "public-read" });
  assert.deepEqual(getUploadAclOptions(" PRIVATE "), { ACL: "private" });
});

test("rejects unrecognized ACL settings instead of silently changing access", () => {
  assert.throws(() => getUploadAclOptions("public-read-write"), /STORAGE_UPLOAD_ACL/);
});

(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "38c15ed1-e9b2-4eed-957f-e515f898d482", e._sentryDebugIdIdentifier = "sentry-dbid-38c15ed1-e9b2-4eed-957f-e515f898d482");
	} catch {}
})();
import { $fe21c36db05242bb$export$d7b12c4107be0d61 as e, AMANE_BRIDGE_CHECK_URL as t, AMANE_BRIDGE_KEY as n, AMANE_BRIDGE_REBUILD_URL as r, ActionSpinner as i, ApiError as a, Button as o, CHECK_ALL_KEY as s, COVER_JOB_KEY as c, CUSTOM_SOURCES_KEY as l, CUSTOM_SOURCES_URL as u, Checkbox as d, CodeBlock as f, Disclosure as p, ErrorText as m, ExternalLink as h, Fact as g, FactList as _, FieldLabel as v, FileDropField as ee, Footer as y, Help as b, Input as x, IssueRow as S, JAVDB_BROWSER_LOGIN_URL as te, LinkButton as C, Note as w, OrderedPreferenceList as T, QueryErrorNote as E, Rows as D, SCRAPING_CHECK_ALL_URL as O, SCRAPING_CHECK_URL as k, SCRAPING_COVER_URL as ne, SCRAPING_KEY as A, SCRAPING_SETTINGS_URL as re, SEGMENT as ie, SEGMENTED_TRACK as ae, Section as j, SectionToc as oe, SegmentedRadioGroup as se, Select as M, Select$1 as ce, SelectField as N, SelectItem as le, SelectItem$1 as ue, SettingsCard as de, SettingsRow as fe, SiteMark as pe, Stack as P, StatusLabel as F, TaskProgress as I, __toESM as me, activityKind as L, apiSend as R, busyProps as z, checkText as he, codedText as B, composingKey as V, confirmModal as H, errorMessage as U, esc as W, fetchAmaneBridge as G, fetchCheckAllJob as ge, fetchCoverJob as _e, fetchCustomSources as ve, fetchSources as ye, i2 as be, interfaceLanguage as xe, jobText as K, joinList as Se, momentText as q, partsLabel as Ce, queryClient as J, require_jsx_runtime as Y, require_react as we, serverLabel as Te, t as X, useAction as Ee, useBackgroundJob as De, useMutation as Z, useQuery as Oe } from "./peach-app.js";
import { ConnectionStatus as ke } from "./peach-app.connection-status-C8hVIgjG.js";
import { Page as Ae } from "./peach-app.page-QAncjzM1.js";
import { ManualSourceLogin as je, SourceBrowserLoginButton as Me, SourceBrowserLoginStatus as Ne, sourceBrowserLoginUrl as Pe, useSourceBrowserLogin as Fe } from "./peach-app.source-browser-login-CwtkSKTI.js";
// src/react/scraping/custom-sources.tsx
var Q = /* @__PURE__ */ me(we(), 1), $ = Y(), Ie = [
	["code", X("manage:shared.code")],
	["title", X("manage:shared.title")],
	["studio", X("manage:customSources.fieldStudio")],
	["series", X("manage:shared.series")],
	["release_date", X("manage:shared.releaseDate")],
	["performers", X("manage:customSources.fieldPerformers")],
	["tags", X("manage:customSources.fieldTags")]
], Le = [
	["censored", X("manage:customSources.typeCensored")],
	["amateur", X("manage:customSources.typeAmateur")],
	["uncensored", X("manage:shared.uncensored")],
	["fc2", "FC2"],
	["kmib", X("manage:customSources.typeKoreanMib")],
	["other", X("manage:shared.other")],
	["unsure", X("manage:customSources.typeUnverifiedCode")],
	["unknown", X("manage:shared.unknown")]
], Re = () => ({
	name: "",
	endpoint: "",
	enabled: !1,
	fields: {
		code: "id",
		title: "title"
	},
	content_types: ["censored"]
});
function ze({ receipt: e }) {
	let [t, n] = (0, Q.useState)(null), r = Oe({
		queryKey: l,
		queryFn: ({ signal: e }) => ve(e)
	}), i = Ee(), a = (e) => J.setQueryData(l, e), s = !!(r.isPending || r.error || r.data?.items.length || i.error), c = /* @__PURE__ */ (0, $.jsx)(o, {
		variant: "secondary",
		onClick: () => n(Re()),
		children: /* @__PURE__ */ (0, $.jsx)("span", {
			"data-copy-key": "manage.customSources.addSource",
			children: X("manage:customSources.addSource")
		})
	});
	return /* @__PURE__ */ (0, $.jsxs)(j, {
		id: "custom-sources",
		title: X("manage:customSources.title"),
		children: [
			s ? /* @__PURE__ */ (0, $.jsxs)(P, { children: [
				r.isPending ? /* @__PURE__ */ (0, $.jsxs)("div", {
					role: "status",
					"data-skeleton": "",
					"aria-label": X("manage:customSources.loading"),
					className: "flex min-h-9 items-center gap-3",
					"aria-busy": "true",
					children: [/* @__PURE__ */ (0, $.jsx)("span", {
						className: "skeleton-sheen h-3.5 w-1/3 rounded-sm",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, $.jsx)("span", {
						className: "skeleton-sheen ml-auto h-8 w-24 rounded-lg",
						"aria-hidden": "true"
					})]
				}) : null,
				r.error ? /* @__PURE__ */ (0, $.jsx)(E, {
					titleKey: "manage:customSources.loadFailed",
					query: r
				}) : null,
				r.data?.items.map((t) => /* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex flex-wrap items-center gap-3",
					children: [
						/* @__PURE__ */ (0, $.jsx)("span", {
							className: "min-w-0 flex-1",
							children: t.name
						}),
						/* @__PURE__ */ (0, $.jsx)(F, {
							tone: t.enabled ? "success" : "neutral",
							children: t.enabled ? X("manage:customSources.enabled") : X("manage:customSources.disabled")
						}),
						/* @__PURE__ */ (0, $.jsx)(o, {
							variant: "secondary",
							onClick: () => n(t),
							children: X("manage:shared.edit")
						}),
						/* @__PURE__ */ (0, $.jsx)(o, {
							variant: "secondary",
							...z(i.busy === t.id),
							onClick: () => void i.run(t.id, (e) => R(u, {
								...t,
								enabled: !t.enabled
							}, "POST", e), (n) => {
								a(n), e(t.enabled ? X("manage:customSources.sourceDisabled") : X("manage:customSources.sourceEnabled"));
							}),
							children: t.enabled ? X("manage:customSources.disable") : X("manage:customSources.enable")
						}),
						/* @__PURE__ */ (0, $.jsx)(o, {
							variant: "secondary",
							onClick: () => H({
								title: X("manage:customSources.deleteTitle"),
								body: X("manage:customSources.deleteBody", { name: W(t.name) }),
								confirmLabel: X("manage:customSources.deleteConfirm"),
								danger: !0,
								holdToConfirm: !0,
								onConfirm: async () => {
									a(await R(u, {
										action: "delete",
										id: t.id
									})), n(null), e(X("manage:customSources.deleted"));
								}
							}),
							children: X("manage:shared.delete")
						})
					]
				}, t.id)),
				i.error ? /* @__PURE__ */ (0, $.jsx)(m, { children: i.error }) : null
			] }) : null,
			t ? null : s ? /* @__PURE__ */ (0, $.jsx)(y, { children: c }) : /* @__PURE__ */ (0, $.jsxs)(P, { children: [/* @__PURE__ */ (0, $.jsx)(b, { children: /* @__PURE__ */ (0, $.jsx)("span", {
				"data-copy-key": "manage.customSources.emptyGuide",
				children: X("manage:customSources.emptyGuide")
			}) }), /* @__PURE__ */ (0, $.jsx)("div", {
				className: "flex justify-end",
				children: c
			})] }),
			t ? /* @__PURE__ */ (0, $.jsx)(Be, {
				initial: t,
				cancel: () => n(null),
				saved: (t) => {
					a(t), n(null), e(X("manage:customSources.saved"));
				}
			}, t.id || "new") : null
		]
	});
}
function Be({ initial: e, cancel: t, saved: n }) {
	let [r, s] = (0, Q.useState)(e), [c, l] = (0, Q.useState)(""), [p, h] = (0, Q.useState)(""), g = (0, Q.useRef)(null), [_, ee] = (0, Q.useState)(!1), [S, te] = (0, Q.useState)(""), C = r.name.trim() ? "" : X("server:errors.customMetadata.nameLength"), w = r.endpoint.trim().replace("{code}", ""), T = !r.endpoint.includes("{code}") || /[{}]/.test(w) ? X("server:errors.customMetadata.endpointNeedsCode") : "", E = () => requestAnimationFrame(() => g.current?.querySelector("input[aria-invalid=\"true\"]")?.focus()), D = (0, Q.useRef)(0), O = Ee(), k = (e) => {
		D.current++, s((t) => ({
			...t,
			...e
		})), h("");
	};
	return /* @__PURE__ */ (0, $.jsxs)("form", {
		ref: g,
		noValidate: !0,
		"aria-label": X("manage:customSources.formLabel"),
		"aria-busy": O.busy === "preview",
		onSubmit: (e) => {
			if (e.preventDefault(), ee(!0), C || T) {
				E();
				return;
			}
			let t = D.current;
			O.run("save", (e) => R(u, r, "POST", e), n, (e) => {
				t === D.current && ((e instanceof a ? e.body : null)?.message_code === "errors.customMetadata.endpointNotPublicHttps" ? (te(U(e)), E()) : O.setError(U(e)));
			});
		},
		children: [/* @__PURE__ */ (0, $.jsxs)(P, { children: [
			/* @__PURE__ */ (0, $.jsx)(x, {
				label: X("manage:customSources.name"),
				value: r.name,
				maxLength: 80,
				isRequired: !0,
				validationBehavior: "aria",
				isInvalid: _ && !!C,
				hint: _ && C || void 0,
				onChange: (e) => k({ name: e })
			}),
			/* @__PURE__ */ (0, $.jsx)(x, {
				label: X("manage:customSources.endpoint"),
				value: r.endpoint,
				maxLength: 2048,
				isRequired: !0,
				validationBehavior: "aria",
				isInvalid: _ && !!(T || S),
				hint: _ && (T || S) || void 0,
				placeholder: "https://example.com/api/movies/{code}",
				onChange: (e) => {
					te(""), k({ endpoint: e });
				}
			}),
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ (0, $.jsx)(v, { children: X("manage:customSources.network") }), /* @__PURE__ */ (0, $.jsx)(N, {
					id: "custom-source-network",
					label: X("manage:customSources.network"),
					epoch: 0,
					value: r.network || "direct",
					options: [["direct", X("manage:processingTraffic.connectionDirect")], ["peach_proxy", X("manage:customSources.peachProxy")]],
					onPick: (e) => k({ network: e })
				})]
			}),
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ (0, $.jsx)(v, { children: X("manage:customSources.codeFormat") }), /* @__PURE__ */ (0, $.jsx)(N, {
					id: "custom-source-code-format",
					label: X("manage:customSources.codeFormat"),
					epoch: 0,
					value: r.code_format || "original",
					options: [
						["original", X("manage:customSources.codeAsIs")],
						["lowercase", X("manage:customSources.codeLowercase")],
						["compact", X("manage:customSources.codeNoHyphens")],
						["underscore", X("manage:customSources.codeUnderscores")]
					],
					onPick: (e) => k({ code_format: e })
				})]
			}),
			/* @__PURE__ */ (0, $.jsx)(b, { children: X("manage:customSources.help") }),
			Ie.map(([e, t]) => /* @__PURE__ */ (0, $.jsx)(x, {
				label: X("manage:customSources.fieldPath", { field: t }),
				value: r.fields[e] || "",
				onChange: (t) => {
					let n = { ...r.fields };
					t ? n[e] = t : delete n[e], k({ fields: n });
				}
			}, e)),
			/* @__PURE__ */ (0, $.jsx)("div", {
				className: "flex flex-wrap gap-3",
				role: "group",
				"aria-label": X("manage:customSources.contentTypes"),
				children: Le.map(([e, t]) => /* @__PURE__ */ (0, $.jsx)(d, {
					isSelected: r.content_types.includes(e),
					onChange: (t) => k({ content_types: t ? [...r.content_types, e] : r.content_types.filter((t) => t !== e) }),
					children: t
				}, e))
			}),
			/* @__PURE__ */ (0, $.jsx)(d, {
				isSelected: r.enabled,
				onChange: (e) => k({ enabled: e }),
				children: X("manage:customSources.enableSource")
			}),
			/* @__PURE__ */ (0, $.jsx)(x, {
				label: X("manage:customSources.testCode"),
				value: c,
				onChange: (e) => {
					D.current++, l(e), h("");
				},
				onKeyDown: (e) => {
					if (e.key !== "Enter" || V(e.nativeEvent)) return;
					e.preventDefault();
					let t = D.current;
					O.run("preview", (e) => R(u, {
						...r,
						code: c,
						action: "preview"
					}, "POST", e), (e) => {
						t === D.current && h(JSON.stringify(e.record, null, 2));
					}, (e) => {
						t === D.current && O.setError(U(e));
					});
				}
			}),
			O.busy === "preview" ? /* @__PURE__ */ (0, $.jsx)(b, {
				role: "status",
				children: /* @__PURE__ */ (0, $.jsxs)("span", {
					className: "inline-flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, $.jsx)(i, {}), X("manage:customSources.testing")]
				})
			}) : null,
			p ? /* @__PURE__ */ (0, $.jsx)(f, {
				code: p,
				language: "json",
				label: X("manage:customSources.response")
			}) : null,
			O.error ? /* @__PURE__ */ (0, $.jsx)(m, { children: O.error }) : null
		] }), /* @__PURE__ */ (0, $.jsxs)(y, { children: [/* @__PURE__ */ (0, $.jsx)(o, {
			variant: "secondary",
			type: "button",
			onClick: t,
			children: X("manage:shared.cancel")
		}), /* @__PURE__ */ (0, $.jsx)(o, {
			type: "submit",
			...z(O.busy === "save"),
			children: X("manage:customSources.saveSource")
		})] })]
	});
}
// src/react/scraping/source-policy.tsx
function Ve({ initial: e, toast: t }) {
	let [n, r] = (0, Q.useState)({
		preferred_sources: e.preferred_sources,
		disabled_sources: e.disabled_sources,
		concurrency: e.concurrency ?? null
	}), [i, a] = (0, Q.useState)(String(e.concurrency ?? e.default_concurrency)), s = n.concurrency === null ? null : Number(i), c = s !== null && (!/^[1-9]\d*$/.test(i) || !Number.isSafeInteger(s)), l = (e) => Te(e.label_code || "", e.label), u = Z({
		mutationFn: () => R(re, { collection_policy: {
			...n,
			concurrency: s
		} }),
		onSuccess: (n) => {
			r(n.collection_policy), a(String(n.collection_policy.concurrency ?? e.default_concurrency)), J.setQueryData(A, (t) => t && {
				...t,
				collection_policy: {
					...e,
					...n.collection_policy
				}
			}), t(X("manage:collectionPolicy.saved"));
		}
	});
	return /* @__PURE__ */ (0, $.jsxs)(j, {
		id: "collection-policy",
		title: X("manage:collectionPolicy.title"),
		children: [
			/* @__PURE__ */ (0, $.jsx)(b, { children: X("manage:collectionPolicy.help") }),
			/* @__PURE__ */ (0, $.jsxs)(P, { children: [
				/* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex flex-wrap items-end gap-3",
					children: [/* @__PURE__ */ (0, $.jsxs)(M, {
						"aria-label": X("manage:collectionPolicy.concurrency"),
						selectedKey: n.concurrency === null ? "auto" : "custom",
						isDisabled: u.isPending,
						onSelectionChange: (t) => r((n) => ({
							...n,
							concurrency: t === "auto" ? null : e.default_concurrency
						})),
						children: [/* @__PURE__ */ (0, $.jsx)(le, {
							id: "auto",
							children: X("manage:collectionPolicy.auto", { count: e.default_concurrency })
						}), /* @__PURE__ */ (0, $.jsx)(le, {
							id: "custom",
							children: X("manage:collectionPolicy.custom")
						})]
					}), n.concurrency === null ? null : /* @__PURE__ */ (0, $.jsx)(x, {
						label: X("manage:collectionPolicy.assets"),
						type: "number",
						inputMode: "numeric",
						className: "w-40",
						autoComplete: "off",
						value: i,
						onChange: a,
						isDisabled: u.isPending,
						isInvalid: c,
						hint: c ? X("manage:collectionPolicy.invalid") : void 0
					})]
				}),
				/* @__PURE__ */ (0, $.jsx)(b, { children: X("manage:collectionPolicy.timing") }),
				/* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, $.jsx)(o, {
						variant: "secondary",
						size: "small",
						disabled: u.isPending,
						onClick: () => r((e) => ({
							...e,
							preferred_sources: ["javbus", "javdb"],
							disabled_sources: e.disabled_sources.filter((e) => !["javbus", "javdb"].includes(e))
						})),
						children: X("manage:collectionPolicy.preferPair")
					}), /* @__PURE__ */ (0, $.jsx)(o, {
						variant: "secondary",
						size: "small",
						disabled: u.isPending,
						onClick: () => r((e) => ({
							...e,
							preferred_sources: [],
							disabled_sources: []
						})),
						children: X("manage:collectionPolicy.reset")
					})]
				}),
				/* @__PURE__ */ (0, $.jsx)("fieldset", {
					disabled: u.isPending,
					"aria-label": X("manage:collectionPolicy.order"),
					children: /* @__PURE__ */ (0, $.jsx)(T, {
						allowEmpty: !0,
						items: e.sources.filter((e) => !n.disabled_sources.includes(e.source)).map((e) => ({
							key: e.source,
							label: l(e)
						})),
						order: n.preferred_sources,
						chooseLabel: X("manage:collectionPolicy.add"),
						allShown: X("manage:collectionPolicy.allPreferred"),
						empty: /* @__PURE__ */ (0, $.jsx)(b, { children: X("manage:collectionPolicy.builtin") }),
						onChange: (e) => {
							u.isPending || r((t) => ({
								...t,
								preferred_sources: e
							}));
						}
					})
				}),
				/* @__PURE__ */ (0, $.jsx)(p, {
					summary: X("manage:collectionPolicy.enabled"),
					children: /* @__PURE__ */ (0, $.jsx)("ul", {
						className: "flex flex-col gap-3",
						children: e.sources.map((e) => /* @__PURE__ */ (0, $.jsx)("li", { children: /* @__PURE__ */ (0, $.jsx)(d, {
							isSelected: !n.disabled_sources.includes(e.source),
							isDisabled: u.isPending,
							onChange: (t) => r((n) => ({
								...n,
								preferred_sources: t ? n.preferred_sources : n.preferred_sources.filter((t) => t !== e.source),
								disabled_sources: t ? n.disabled_sources.filter((t) => t !== e.source) : [...n.disabled_sources, e.source]
							})),
							children: l(e)
						}) }, e.source))
					})
				}),
				/* @__PURE__ */ (0, $.jsx)(b, { children: X("manage:collectionPolicy.scope") }),
				u.error ? /* @__PURE__ */ (0, $.jsx)(w, {
					tone: "error",
					children: U(u.error)
				}) : null
			] }),
			/* @__PURE__ */ (0, $.jsx)(y, { children: /* @__PURE__ */ (0, $.jsx)(o, {
				...z(u.isPending),
				disabled: c || u.isPending,
				onClick: () => u.mutate(),
				children: X("manage:collectionPolicy.save")
			}) })
		]
	});
}
// src/react/scraping/scraping-page.tsx
var He = [["peach", X("manage:customSources.peachProxy")], ["direct", X("manage:sourceSettings.direct")]];
function Ue(e) {
	return He.some(([t]) => t === e) || !e ? [...He] : [...He, [e, e]];
}
function We(e) {
	try {
		return new URL(e).host || e;
	} catch {
		return e;
	}
}
var Ge = [["paste", X("manage:sourceSettings.pasteCookie")], ["file", X("manage:sourceSettings.uploadFile")]], Ke = [A];
function qe() {
	return /* @__PURE__ */ (0, $.jsx)(pe, { source: "github" });
}
function Je({ source: t, browserAvailable: n, toast: r, open: i, onOpenChange: a }) {
	let s = t.source === "javdb", c = n && (s || t.browser_login === !0), [l, u] = (0, Q.useState)(t.network), [d, f] = (0, Q.useState)(""), [g, _] = (0, Q.useState)(""), [v, b] = (0, Q.useState)(""), [S, T] = (0, Q.useState)(Ge[0][0]), [E, O] = (0, Q.useState)(""), [ne, j] = (0, Q.useState)(null), [oe, M] = (0, Q.useState)(""), N = (0, Q.useRef)(0), [le, I] = (0, Q.useState)(!1);
	function me() {
		f(""), _(""), b(""), O(""), M(""), ++N.current, I(!1);
	}
	let L = Z({
		mutationFn: (e) => R(re, {
			source: t.source,
			network: l,
			cookie: d,
			cookies_text: v,
			revoke: e,
			...g ? { api_key: g } : {}
		}, "POST", void 0, E && !e ? j : void 0),
		onSettled: () => j(null),
		onSuccess: (e, n) => {
			J.setQueryData(A, (t) => t && {
				...t,
				sources: t.sources.map((t) => t.source === e.saved.source ? e.saved : t)
			}), me(), r(X(n ? t.accepts_api_key ? "manage:sourceSettings.apiKeyRemoved" : "manage:sourceSettings.cookieRevoked" : "manage:sourceSettings.saved"));
		}
	}), V = Z({ mutationFn: () => R(k, {
		source: t.source,
		lookup: !0
	}) }), H = Z({ mutationFn: () => R(k, {
		source: t.source,
		verify_session: !0
	}) }), W = Fe(s ? te : Pe(t.source), c && i, Ke), G = le || L.isPending || V.isPending || H.isPending || W.busy, ge = (e) => {
		e.preventDefault(), G || (V.reset(), H.reset(), L.mutate(!1));
	}, _e = () => {
		G || (V.reset(), H.reset(), L.mutate(!0));
	}, ve = () => {
		G || (L.reset(), V.mutate());
	};
	async function ye(e) {
		let t = ++N.current;
		if (b(""), O(""), M(""), !e.name.toLowerCase().endsWith(".txt")) M(X("shell:fileTransfer.textOnly"));
		else if (e.size > 262144) M(X("manage:sourceSettings.cookieTooLarge"));
		else {
			I(!0);
			try {
				let n = await e.text();
				if (t !== N.current) return;
				b(n), O(e.name);
			} catch {
				t === N.current && M(X("manage:sourceSettings.cookieFileUnread"));
			} finally {
				t === N.current && I(!1);
			}
		}
	}
	let K = oe || (L.error ? U(L.error) : "") || (V.error ? U(V.error) : "") || (H.error ? U(H.error) : "") || W.error, Se = V.data?.results ?? [], q = H.data?.results[0], Ce = l === "peach" || t.accepts_cookie || t.accepts_api_key || t.browser || !!K || Se.length > 0, Y = B(t, "label"), we = /* @__PURE__ */ (0, $.jsxs)("form", {
		"aria-label": Y,
		noValidate: !0,
		onSubmit: ge,
		className: "min-w-0 wrap-anywhere",
		children: [
			t.login ? /* @__PURE__ */ (0, $.jsx)("div", {
				className: "flex pb-2 pr-3",
				children: /* @__PURE__ */ (0, $.jsx)(h, {
					href: s ? new URL("/login", t.login).href : t.login,
					children: s ? X("manage:sourceSettings.javdbSignIn") : We(t.login)
				})
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(D, { children: /* @__PURE__ */ (0, $.jsx)(fe, {
				label: X("manage:sourceSettings.connectionMode"),
				children: /* @__PURE__ */ (0, $.jsx)(ce, {
					"aria-label": X("manage:sourceSettings.connectionMode"),
					className: "w-44 min-w-0",
					selectedKey: l,
					onSelectionChange: (e) => {
						e !== null && u(String(e));
					},
					children: Ue(l).map(([e, t]) => /* @__PURE__ */ (0, $.jsx)(ue, {
						id: e,
						children: t
					}, e))
				})
			}) }),
			t.cooldown_until && t.cooldown_until > Date.now() / 1e3 ? /* @__PURE__ */ (0, $.jsx)(w, {
				tone: "warning",
				children: /* @__PURE__ */ (0, $.jsxs)("span", {
					className: "inline-flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ (0, $.jsx)(F, {
						tone: "warning",
						children: X("manage:sourceSettings.coolingDown")
					}), /* @__PURE__ */ (0, $.jsx)("span", { children: X("manage:sourceSettings.retryAfter", { time: (/* @__PURE__ */ new Date(t.cooldown_until * 1e3)).toLocaleString(xe) }) })]
				})
			}) : null,
			Ce ? /* @__PURE__ */ (0, $.jsxs)(P, {
				divided: !0,
				children: [
					l === "peach" ? /* @__PURE__ */ (0, $.jsx)("span", {
						className: "self-start",
						children: /* @__PURE__ */ (0, $.jsx)(C, {
							href: "/settings/network#peachProxy",
							size: "small",
							trailingIcon: be,
							children: X("manage:sourceSettings.setUpProxy")
						})
					}) : null,
					t.browser ? /* @__PURE__ */ (0, $.jsx)("p", {
						className: "text-body-2-regular text-text-secondary",
						children: X("manage:sourceSettings.browserVerification")
					}) : null,
					t.accepts_api_key ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
						/* @__PURE__ */ (0, $.jsx)("span", {
							className: "self-start",
							children: /* @__PURE__ */ (0, $.jsx)(F, {
								tone: t.api_key_saved ? "success" : "neutral",
								children: X(t.api_key_saved ? "manage:sourceSettings.apiKeySaved" : "manage:sourceSettings.apiKeyNotSet")
							})
						}),
						/* @__PURE__ */ (0, $.jsx)("p", {
							className: "text-body-2-regular text-text-secondary",
							"data-copy-key": `source-settings.${t.source}.hint`,
							children: X(t.source === "theporndb" ? "manage:sourceSettings.thePornDbHint" : "manage:sourceSettings.stashDbHint")
						}),
						/* @__PURE__ */ (0, $.jsx)(x, {
							type: "password",
							label: X("manage:sourceSettings.apiKey"),
							autoComplete: "off",
							value: g,
							onChange: _
						})
					] }) : null,
					t.accepts_cookie && !t.browser ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsxs)("div", {
						className: "flex flex-col gap-2",
						children: [
							/* @__PURE__ */ (0, $.jsx)("span", {
								className: "self-start",
								children: /* @__PURE__ */ (0, $.jsx)(F, {
									tone: t.cookie_saved ? "success" : "neutral",
									children: t.cookie_saved ? X("manage:sourceSettings.cookieSaved") : X("manage:sourceSettings.cookieNotSet")
								})
							}),
							/* @__PURE__ */ (0, $.jsx)("p", {
								className: "text-body-2-regular text-text-secondary",
								children: X(s && W.data?.available ? "manage:sourceSettings.javdbSessionHint" : t.cookie_saved ? "manage:sourceSettings.signInUnverified" : "manage:sourceSettings.provideCookieHint")
							}),
							c || s ? /* @__PURE__ */ (0, $.jsxs)("div", {
								className: "flex flex-wrap gap-2",
								children: [/* @__PURE__ */ (0, $.jsx)(Me, {
									login: W,
									disabled: G,
									onStart: H.reset
								}), s ? /* @__PURE__ */ (0, $.jsx)(o, {
									variant: "secondary",
									...z(G),
									onClick: () => {
										G || (L.reset(), H.mutate());
									},
									children: X("manage:sourceSettings.testJavdbSession")
								}) : null]
							}) : null,
							/* @__PURE__ */ (0, $.jsx)(Ne, {
								login: W,
								saved: t.cookie_saved
							}),
							q ? /* @__PURE__ */ (0, $.jsx)(w, {
								tone: q.ok ? "success" : q.kind === "unchecked" ? "neutral" : "warning",
								children: he(q, Y)
							}) : null
						]
					}), /* @__PURE__ */ (0, $.jsxs)(je, {
						available: c && W.data?.available,
						children: [/* @__PURE__ */ (0, $.jsx)(se, {
							"aria-label": X("manage:sourceSettings.cookieMethod"),
							value: S,
							onChange: (e) => {
								T(e), me();
							},
							className: ae,
							children: Ge.map(([t, n]) => /* @__PURE__ */ (0, $.jsx)(e, {
								value: t,
								className: ie,
								children: n
							}, t))
						}), S === "paste" ? /* @__PURE__ */ (0, $.jsx)(x, {
							type: "password",
							label: "Cookie",
							autoComplete: "off",
							value: d,
							onChange: f
						}) : /* @__PURE__ */ (0, $.jsx)(ee, {
							label: X("manage:sourceSettings.cookieFileLabel"),
							choose: X("manage:sourceSettings.chooseFile"),
							accept: ".txt",
							name: E,
							hint: X("shell:fileTransfer.dropText"),
							disabled: G,
							uploading: !!E && L.isPending && !L.variables,
							reading: ne,
							onFile: ye
						})]
					})] }) : null,
					K ? /* @__PURE__ */ (0, $.jsx)(m, { children: K }) : null,
					Se.map((e) => {
						let n = e.kind === "unchecked" ? "neutral" : e.ok ? "success" : "error", r = e.target === "lookup" ? X(e.ok ? "manage:sourceSettings.sampleMatched" : "manage:sourceSettings.sampleFailed") : e.kind === "unchecked" ? X("manage:sourceSettings.unchecked") : e.ok ? X("manage:sourceSettings.reachable") : X("manage:sourceSettings.connectionFailed");
						return /* @__PURE__ */ (0, $.jsx)(w, {
							tone: n,
							children: /* @__PURE__ */ (0, $.jsxs)("span", {
								className: "flex flex-col items-start gap-1",
								children: [/* @__PURE__ */ (0, $.jsx)(ke, {
									tone: n,
									children: r
								}), /* @__PURE__ */ (0, $.jsx)("span", { children: he(e, B(t, "label")) })]
							})
						}, e.label);
					})
				]
			}) : null,
			/* @__PURE__ */ (0, $.jsxs)(y, { children: [
				t.api_key_saved ? /* @__PURE__ */ (0, $.jsx)(o, {
					variant: "secondary",
					onClick: _e,
					...z(G),
					children: X("manage:sourceSettings.removeApiKey")
				}) : null,
				t.accepts_cookie && t.cookie_saved ? /* @__PURE__ */ (0, $.jsx)(o, {
					variant: "secondary",
					onClick: _e,
					...z(G),
					children: X("manage:sourceSettings.revokeCookie")
				}) : null,
				/* @__PURE__ */ (0, $.jsx)(o, {
					variant: "secondary",
					onClick: ve,
					...z(G),
					children: X("manage:sourceSettings.testConnection")
				}),
				/* @__PURE__ */ (0, $.jsx)(o, {
					type: "submit",
					...z(G),
					children: X("manage:shared.save")
				})
			] })
		]
	});
	return /* @__PURE__ */ (0, $.jsx)("div", {
		id: `source-${t.source}`,
		className: "[&_summary]:pr-3",
		children: /* @__PURE__ */ (0, $.jsx)(de, { children: /* @__PURE__ */ (0, $.jsx)(p, {
			isOpen: i,
			onOpenChange: a,
			trailing: !0,
			contentClassName: "pt-0",
			summary: /* @__PURE__ */ (0, $.jsxs)("span", {
				className: "flex min-w-0 items-center gap-2 py-3 pr-2 text-body-medium text-text-primary",
				children: [/* @__PURE__ */ (0, $.jsx)(pe, { source: t.source }), /* @__PURE__ */ (0, $.jsx)("span", { children: Y })]
			}),
			children: we
		}) })
	});
}
var Ye = {
	ok: "success",
	auth: "warning",
	http: "error",
	cooldown: "warning",
	network: "error",
	skipped: "neutral"
}, Xe = [
	"ok",
	"auth",
	"cooldown",
	"http",
	"network",
	"skipped"
];
function Ze(e, t) {
	let n = B(e, "label");
	return t.target === "cdn" ? X("manage:connectionCheck.hdImages", { source: n }) : n;
}
function Qe({ toast: e }) {
	let { job: t, running: n, start: r, query: i } = De({
		queryKey: s,
		queryFn: ({ signal: e }) => ge(e),
		start: (e) => R(O, { retry_failed: e }),
		onFinish: (t) => {
			J.invalidateQueries({
				queryKey: A,
				exact: !0
			}), t.status === "complete" && e(t.failed ? X("manage:connectionCheck.doneWithFailures", { count: t.failed }) : X("manage:connectionCheck.doneAllReachable"));
		}
	}), a = (e) => {
		e.preventDefault(), !i.data || n || r.isPending || r.mutate(!1);
	}, c = (t?.results ?? []).flatMap((e) => e.results.map((t) => ({
		source: e.source,
		name: Ze(e, t),
		check: t
	}))), l = (e, t) => /* @__PURE__ */ (0, $.jsxs)("span", {
		className: "inline-flex min-w-0 items-center gap-1.5",
		children: [/* @__PURE__ */ (0, $.jsx)(pe, { source: e }), t]
	}), u = c.filter(({ check: e }) => e.outcome === "ok"), d = c.some(({ check: e }) => e.outcome === "network" || e.outcome === "http" && e.reason !== "rate_limited"), f = c.filter(({ check: e }) => e.outcome !== "ok").sort((e, t) => Xe.indexOf(e.check.outcome) - Xe.indexOf(t.check.outcome)), m = r.error ? U(r.error) : i.error ? U(i.error) : t?.status === "failed" ? K(t, "error") || X("manage:connectionCheck.notFinished") : "", h = t?.status === "complete" && t.completed_at ? [q((/* @__PURE__ */ new Date(t.completed_at * 1e3)).toISOString()), t.elapsed_s === void 0 ? "" : X("manage:connectionCheck.elapsed", { seconds: t.elapsed_s.toFixed(1) })].filter(Boolean).join(" · ") : "";
	return /* @__PURE__ */ (0, $.jsxs)(j, {
		id: "check-all",
		title: X("manage:connectionCheck.title"),
		onSubmit: a,
		children: [/* @__PURE__ */ (0, $.jsxs)(P, { children: [
			i.isPending ? /* @__PURE__ */ (0, $.jsx)("div", {
				role: "status",
				"aria-label": X("manage:connectionCheck.loadingStatus"),
				"data-skeleton": "",
				className: "skeleton-sheen h-6 rounded-md"
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(b, { children: X("manage:connectionCheck.help") }),
			n ? /* @__PURE__ */ (0, $.jsx)(I, {
				embedded: !0,
				kind: "radar",
				value: t?.checked ?? 0,
				total: t?.total ?? 0,
				label: X("manage:connectionCheck.checkedCount", {
					checked: t?.checked ?? 0,
					count: t?.total ?? 0
				})
			}) : null,
			m ? /* @__PURE__ */ (0, $.jsx)(w, {
				tone: "error",
				children: m
			}) : null,
			c.length ? /* @__PURE__ */ (0, $.jsx)("div", {
				className: "flex flex-wrap gap-2",
				children: Xe.map((e) => {
					let t = c.filter(({ check: t }) => t.outcome === e).length;
					return t ? /* @__PURE__ */ (0, $.jsxs)(F, {
						tone: Ye[e],
						children: [
							B(c.find(({ check: t }) => t.outcome === e)?.check, "outcome_label"),
							" ",
							t
						]
					}, e) : null;
				})
			}) : null,
			f.length ? /* @__PURE__ */ (0, $.jsx)("ul", {
				className: "flex min-w-0 flex-col",
				children: f.map(({ source: e, name: t, check: n }) => /* @__PURE__ */ (0, $.jsx)(S, {
					title: l(e, t),
					children: /* @__PURE__ */ (0, $.jsxs)("span", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, $.jsx)(F, {
								tone: Ye[n.outcome],
								children: B(n, "outcome_label")
							}),
							n.outcome === "auth" ? /* @__PURE__ */ (0, $.jsx)("a", {
								href: `#source-${e}`,
								className: "underline",
								children: X("manage:connectionCheck.openSource")
							}) : null,
							n.message ? /* @__PURE__ */ (0, $.jsx)("span", {
								className: "text-body-2-regular text-text-secondary",
								children: B(n, "message")
							}) : null
						]
					})
				}, t))
			}) : null,
			u.length ? /* @__PURE__ */ (0, $.jsx)(p, {
				summary: X("manage:connectionCheck.reachableCount", { count: u.length }),
				children: /* @__PURE__ */ (0, $.jsx)(_, { children: u.map(({ source: e, name: t, check: n }) => /* @__PURE__ */ (0, $.jsx)(g, {
					term: l(e, t),
					children: [n.width ? `${n.width} × ${n.height}` : "", n.elapsed_s === void 0 ? "" : X("manage:connectionCheck.seconds", { seconds: n.elapsed_s.toFixed(2) })].filter(Boolean).join(" · ")
				}, t)) })
			}) : null
		] }), /* @__PURE__ */ (0, $.jsxs)(y, {
			status: h ? X("manage:connectionCheck.lastChecked", { time: h }) : void 0,
			children: [d ? /* @__PURE__ */ (0, $.jsx)(o, {
				variant: "secondary",
				disabled: n || r.isPending,
				onClick: () => r.mutate(!0),
				children: X("manage:connectionCheck.retryFailed")
			}) : null, /* @__PURE__ */ (0, $.jsx)(o, {
				type: "submit",
				disabled: !i.data,
				...z(n || r.isPending),
				children: X("manage:connectionCheck.checkAll")
			})]
		})]
	});
}
var $e = (e) => Te(e.result_code ?? "", e.result ?? "", e.result_params), et = (e) => Ce(e.error_parts, K(e, "error"));
function tt({ toast: e }) {
	let [t, n] = (0, Q.useState)(""), { running: r, outcome: a, start: s, query: l } = De({
		queryKey: c,
		queryFn: ({ signal: e }) => _e(e),
		start: () => R(ne, { code: t }),
		onFinish: (t) => {
			t.status === "complete" && e($e(t) || X("manage:hdCover.fetched"));
		}
	}), u = (e) => {
		e.preventDefault(), l.data && !r && !s.isPending && t.trim() && s.mutate();
	}, d = s.isPending || s.isError ? null : a, f = s.error ? U(s.error) : l.error ? U(l.error) : d?.status === "failed" ? et(d) || X("manage:hdCover.notFound") : "";
	return /* @__PURE__ */ (0, $.jsx)(j, {
		id: "hd-cover",
		title: X("manage:hdCover.title"),
		onSubmit: u,
		children: /* @__PURE__ */ (0, $.jsxs)(P, { children: [
			l.isPending ? /* @__PURE__ */ (0, $.jsx)("div", {
				role: "status",
				"aria-label": X("manage:hdCover.loadingStatus"),
				"data-skeleton": "",
				className: "skeleton-sheen h-6 rounded-md"
			}) : null,
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-wrap items-end gap-2",
				children: [/* @__PURE__ */ (0, $.jsx)("div", {
					className: "min-w-0 flex-1",
					children: /* @__PURE__ */ (0, $.jsx)(x, {
						"aria-label": X("manage:hdCover.codeLabel"),
						isRequired: !0,
						isDisabled: r,
						value: t,
						onChange: n,
						placeholder: X("manage:hdCover.codePlaceholder")
					})
				}), /* @__PURE__ */ (0, $.jsx)(o, {
					type: "submit",
					disabled: !l.data || !t.trim(),
					leadingIcon: s.isPending ? i : void 0,
					...z(r || s.isPending),
					children: X("manage:hdCover.fetchCover")
				})]
			}),
			r ? /* @__PURE__ */ (0, $.jsx)(I, {
				embedded: !0,
				kind: L("scraping-cover"),
				label: X("manage:hdCover.fetching")
			}) : null,
			f ? /* @__PURE__ */ (0, $.jsx)(w, {
				tone: "error",
				children: f
			}) : null,
			d?.status === "complete" ? /* @__PURE__ */ (0, $.jsx)(w, {
				tone: "success",
				children: $e(d) || X("manage:hdCover.fetched")
			}) : null
		] })
	});
}
function nt({ toast: e }) {
	let { query: a, running: s, outcome: c, start: l } = De({
		queryKey: n,
		queryFn: ({ signal: e }) => G(e),
		start: () => R(r, {}),
		jobOf: (e) => e.job,
		withJob: (e, t) => e && {
			...e,
			job: t
		},
		onFinish: (t) => {
			t.status === "complete" && e(B(t, "result") || X("manage:amaneRuntime.rebuilt"));
		}
	}), u = Z({ mutationFn: () => R(t, {}) }), d = a.data;
	if (!d) return a.error ? /* @__PURE__ */ (0, $.jsx)(j, {
		id: "amane",
		title: "amane",
		children: /* @__PURE__ */ (0, $.jsx)(P, { children: /* @__PURE__ */ (0, $.jsx)(w, {
			tone: "error",
			children: U(a.error)
		}) })
	}) : null;
	let f = s || l.isPending || u.isPending, m = l.isPending || l.isError ? null : c, v = l.error ? U(l.error) : u.error ? U(u.error) : m?.status === "failed" ? K(m, "error") || X("manage:amaneRuntime.rebuildNotFinished") : "";
	return /* @__PURE__ */ (0, $.jsxs)(j, {
		id: "amane",
		title: "amane",
		aside: /* @__PURE__ */ (0, $.jsx)(h, {
			href: d.repository,
			leadingIcon: qe,
			children: d.repository
		}),
		children: [
			/* @__PURE__ */ (0, $.jsxs)(_, { children: [
				/* @__PURE__ */ (0, $.jsx)(g, {
					term: X("manage:amaneRuntime.installedVersion"),
					children: d.installed_version || X("manage:amaneRuntime.notInstalled")
				}),
				/* @__PURE__ */ (0, $.jsx)(g, {
					term: X("manage:amaneRuntime.latestVersion"),
					children: u.data ? B(u.data, "latest") : X("manage:amaneRuntime.notChecked")
				}),
				/* @__PURE__ */ (0, $.jsx)(g, {
					term: X("manage:amaneRuntime.runtime"),
					children: d.installed ? X("manage:amaneRuntime.installed") : X("manage:amaneRuntime.notInstalled")
				}),
				/* @__PURE__ */ (0, $.jsx)(g, {
					term: X("manage:amaneRuntime.builtInSites"),
					children: X("manage:amaneRuntime.siteCount", { count: d.sites.length })
				})
			] }),
			/* @__PURE__ */ (0, $.jsxs)(P, {
				divided: !0,
				children: [
					d.sites.length ? /* @__PURE__ */ (0, $.jsx)(p, {
						summary: X("manage:amaneRuntime.showSites"),
						children: /* @__PURE__ */ (0, $.jsx)("p", {
							className: "text-body-2-regular text-text-secondary",
							children: Se(d.sites.map((e) => B(e, "label")))
						})
					}) : null,
					d.problem ? /* @__PURE__ */ (0, $.jsx)(w, {
						tone: "error",
						children: d.problem
					}) : /* @__PURE__ */ (0, $.jsx)(b, { children: X("manage:amaneRuntime.help", {
						license: d.license,
						version: d.version
					}) }),
					s ? /* @__PURE__ */ (0, $.jsx)(I, {
						embedded: !0,
						kind: L("amane-bridge"),
						label: X("manage:amaneRuntime.rebuilding")
					}) : null,
					v ? /* @__PURE__ */ (0, $.jsx)(w, {
						tone: "error",
						children: v
					}) : null,
					m?.status === "complete" ? /* @__PURE__ */ (0, $.jsx)(w, {
						tone: "success",
						children: B(m, "result") || X("manage:amaneRuntime.rebuilt")
					}) : null
				]
			}),
			/* @__PURE__ */ (0, $.jsxs)(y, { children: [/* @__PURE__ */ (0, $.jsx)(o, {
				variant: "secondary",
				onClick: () => {
					f || u.mutate();
				},
				...z(u.isPending),
				children: X("manage:amaneRuntime.checkUpstream")
			}), /* @__PURE__ */ (0, $.jsx)(o, {
				disabled: !!d.problem,
				onClick: () => {
					f || l.mutate();
				},
				leadingIcon: l.isPending ? i : void 0,
				...z(s || l.isPending),
				children: d.installed ? X("manage:amaneRuntime.reinstall") : X("manage:amaneRuntime.install")
			})] })
		]
	});
}
var rt = [
	{
		id: "western",
		sources: [
			"stashdb",
			"theporndb",
			"vixen-network"
		]
	},
	{
		id: "japanese",
		sources: [
			"r18dev",
			"dmm",
			"prestige",
			"mgstage",
			"faleno",
			"dahlia",
			"makers",
			"1pondo",
			"javdb",
			"javbus",
			"airav",
			"avsox",
			"avbase",
			"freejavbt"
		]
	},
	{
		id: "fc2",
		sources: [
			"fc2",
			"fc2cmadb",
			"fc2ppvdb",
			"fc2club",
			"javten",
			"javarchive"
		]
	},
	{
		id: "people",
		sources: [
			"avwikidb",
			"minnano-av",
			"instagram"
		]
	},
	{
		id: "resources",
		sources: ["manko", "sukebei"]
	}
];
function it({ id: e, title: t, children: n }) {
	return /* @__PURE__ */ (0, $.jsxs)("section", {
		id: e,
		"aria-label": t,
		className: "flex min-w-0 flex-col gap-3",
		children: [/* @__PURE__ */ (0, $.jsx)("h3", {
			className: "px-3 text-title-3-medium text-text-primary",
			children: /* @__PURE__ */ (0, $.jsx)("span", { children: t })
		}), n]
	});
}
function at({ toast: e }) {
	let t = Oe({
		queryKey: A,
		queryFn: ({ signal: e }) => ye(e)
	}), [n, r] = (0, Q.useState)(() => /* @__PURE__ */ new Set([location.hash.slice(1)])), i = (0, Q.useCallback)((e, t) => {
		e.startsWith("source-") && !e.startsWith("source-group-") && r((n) => {
			if (n.has(e) === t) return n;
			let r = new Set(n);
			return t ? r.add(e) : r.delete(e), r;
		});
	}, []);
	(0, Q.useEffect)(() => {
		let e = () => i(location.hash.slice(1), !0);
		return window.addEventListener("hashchange", e), () => window.removeEventListener("hashchange", e);
	}, [i]);
	let a = t.data;
	if (!a) return /* @__PURE__ */ (0, $.jsx)(Ae, { children: /* @__PURE__ */ (0, $.jsx)(w, {
		tone: "error",
		title: X("manage:scrapingSources.loadFailedTitle"),
		children: t.error ? U(t.error) : X("manage:scrapingSources.loadFailed")
	}) });
	let o = rt.map(({ id: e, sources: t }) => ({
		id: `source-group-${e}`,
		title: X(`manage:scrapingSources.groups.${e}`),
		sources: t.flatMap((e) => {
			let t = a.sources.find((t) => t.source === e);
			return t ? [t] : [];
		})
	})), s = new Set(o.flatMap((e) => e.sources.map((e) => e.source))), c = a.sources.filter((e) => !s.has(e.source));
	c.length && o.push({
		id: "source-group-other",
		title: X("manage:scrapingSources.groups.other"),
		sources: c
	});
	let l = o.filter((e) => e.sources.length), u = X("manage:scrapingSources.groups.tools");
	return /* @__PURE__ */ (0, $.jsxs)(Ae, { children: [/* @__PURE__ */ (0, $.jsx)("p", {
		className: "text-body-2-regular text-text-secondary",
		children: X("manage:scrapingSources.proxyHint")
	}), /* @__PURE__ */ (0, $.jsxs)(oe, {
		label: X("manage:scrapingSources.contents"),
		entries: [
			...t.data?.collection_policy ? [{
				id: "collection-policy",
				label: X("manage:collectionPolicy.title")
			}] : [],
			...l.map((e) => ({
				id: e.id,
				label: e.title
			})),
			{
				id: "source-tools",
				label: u
			}
		],
		children: [
			t.data?.collection_policy ? /* @__PURE__ */ (0, $.jsx)(Ve, {
				initial: t.data.collection_policy,
				toast: e
			}) : null,
			l.map((r) => /* @__PURE__ */ (0, $.jsx)(it, {
				id: r.id,
				title: r.title,
				children: /* @__PURE__ */ (0, $.jsx)("div", {
					className: "flex flex-col gap-2",
					children: r.sources.map((r) => /* @__PURE__ */ (0, $.jsx)(Je, {
						source: r,
						toast: e,
						browserAvailable: !!t.data?.browser_available,
						open: n.has(`source-${r.source}`),
						onOpenChange: (e) => i(`source-${r.source}`, e)
					}, r.source))
				})
			}, r.id)),
			/* @__PURE__ */ (0, $.jsx)(it, {
				id: "source-tools",
				title: u,
				children: /* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex min-w-0 flex-col gap-6",
					children: [
						/* @__PURE__ */ (0, $.jsx)(Qe, { toast: e }),
						/* @__PURE__ */ (0, $.jsx)(tt, { toast: e }),
						/* @__PURE__ */ (0, $.jsx)(ze, { receipt: e }),
						/* @__PURE__ */ (0, $.jsx)("div", {
							id: "source-amane",
							children: /* @__PURE__ */ (0, $.jsx)(nt, { toast: e })
						})
					]
				})
			})
		]
	})] });
}
export { at as ScrapingPage, We as linkHost, Ue as networkOptions };

//# debugId=38c15ed1-e9b2-4eed-957f-e515f898d482
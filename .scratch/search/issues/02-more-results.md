# 02: Load more results

**What to build:** the user scrolls past the first page of results and gets the next ones, until
there are no more.

**Blocked by:** 01

**Status:** ready-for-agent

- [ ] The next page loads when the user nears the end of the list, using the cursor from the
      previous answer
- [ ] The user sees that more results are loading, and nothing more is requested after the last page
- [ ] When the next page fails, the results already shown stay and the user can try again
- [ ] A video returned on two pages is listed once
- [ ] One page is requested at a time, only after the user scrolls, and pages already shown are
      never requested again
- [ ] A new query starts from its first page
- [ ] The time of a distant page is measured once for one query against a real media server and
      noted here, because the server fetches all results up to the requested page. The owner agrees
      to it first

## Notes

- A page has 20 results by default.
- A distant page costs YouTube requests for all pages before it, so the limits on requests from
  ticket 01 matter even more here. Development uses the fake server.

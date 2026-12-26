# Tasks

Known problems to fix, in suggested order.

## 1. Fix the production build

`npm run build` stops with 10 TypeScript errors.

- [ ] Restore the `NewBlog` type, which is commented out in `src/types.ts` but imported in `src/redux/features/blogs/blogSlice.ts:2`
- [ ] Remove `age` (and `gender`, if present) from the mock users in `Home.test.tsx`, `UserList.test.tsx` and `BlogCard.cy.tsx`; `User` no longer has these fields
- [ ] Handle an undefined `lastLogin` in `src/context/AuthContext.tsx:123`
- [ ] Handle a null `user.email` in `src/hooks/useRegister.ts:143`
- [ ] Add the Cypress types so `cy` is recognised in `Logo.cy.tsx` and `BlogCard.cy.tsx`
- [ ] Add the missing auth context fields to the mock in `BlogCard.cy.tsx:50`
- [ ] Set `noEmit` in `tsconfig.json`; `tsc -b` currently writes compiled `.js` files into `src/`, which Jest then runs as extra tests

**Done when:** `npm run build` succeeds and leaves no `.js` files in `src/`.

## 2. Fix the Jest tests

4 of the 5 test suites fail before running any tests.

- [ ] `Home.test.tsx` and `UserList.test.tsx`: remove `age` from the mock users (same fix as task 1)
- [ ] `Blogform.test.tsx`: add a `TextEncoder` polyfill to the Jest setup
- [ ] `useAuth.test.ts`: write its tests, or delete it; it currently contains none
- [ ] Fix any test failures that show up once the suites run

**Done when:** `npm test` passes.

## 3. Fix the lint errors

- [ ] Remove the unused `on` and `config` parameters in `cypress.config.ts:5`
- [ ] Replace `any` with a specific error type in `src/hooks/useLogin.ts:65`

**Done when:** `npm run lint` reports no errors.

## 4. Connect Edit and Delete on the blog details page

The buttons in `src/components/pages/blog-details/BlogDetails.tsx` have no click handlers.

- [ ] Edit opens the blog form with the current blog filled in
- [ ] Delete removes the blog and returns to the blog list

**Done when:** a blog's author can edit and delete it from its details page.

## 5. Create a Firebase user on registration

The registration form saves the profile to `json-server` only, so the new user cannot log in with their password.

- [ ] Call `createUserWithEmailAndPassword` in `src/hooks/useRegister.ts` before saving the profile
- [ ] Show a clear message for Firebase errors, such as an email already in use
- [ ] Stop saving the plain-text password to `json-server`
- [ ] Remove the registration note from `README.md`

**Done when:** a user can register with the form, log out, and log back in.

## 6. Clean up the sample data

- [ ] Remove the "Firebase Test" blog from `src/database/db.json`; its author (`09ae`) no longer exists

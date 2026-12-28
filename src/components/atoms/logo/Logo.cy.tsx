import Logo from "./Logo";
import { MemoryRouter } from "react-router-dom";

describe("<Logo />", () => {
    it("renders", () => {
        // see: https://on.cypress.io/mounting-react
        cy.mount(
            <MemoryRouter>
                <Logo />
            </MemoryRouter>
        );
        cy.contains("h1", "Blog App");
    });
});

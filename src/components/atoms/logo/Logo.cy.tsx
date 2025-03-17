import React from "react";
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
    });
});

import { fireEvent, render, screen } from "@testing-library/react";
import { expect, jest, test } from "@jest/globals";
import Buttons from "./Buttons";

test("Button renders with label", () => {
    render(<Buttons content="Go Back" />);
    const buttonElement = screen.getByText("Go Back");
    expect(buttonElement).toBeTruthy();
});

test("Button click event", () => {
    const handleCick = jest.fn();
    render(<Buttons content="Go Back" onClick={handleCick} />);
    const buttonElement = screen.getByText("Go Back");
    fireEvent.click(buttonElement);
    fireEvent.click(buttonElement);
    expect(handleCick).toHaveBeenCalledTimes(2);
});

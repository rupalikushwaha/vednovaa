import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router-dom";
import ImageSlider from "../ImageSlider";

function LocationProbe() {
  const location = useLocation();
  return <output data-testid="location">{location.pathname}</output>;
}

describe("ImageSlider", () => {
  it("opens the selected process page when a slider card is clicked", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <ImageSlider />
        <LocationProbe />
      </MemoryRouter>,
    );

    fireEvent.click(screen.getByRole("link", { name: /diagnostic call/i }));

    expect(screen.getByTestId("location").textContent).toBe("/process/diagnostic-call");
  });
});

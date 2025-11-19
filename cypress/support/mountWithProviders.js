import { mount } from "cypress/react18";
import { MemoryRouter } from "react-router-dom";
import { AppContextProvider } from "../../src/context/AppContextProvider";

export function mountWithProviders(component, { route = "/" } = {}) {
  return mount(
    <MemoryRouter initialEntries={[route]}>
      <AppContextProvider>{component}</AppContextProvider>
    </MemoryRouter>
  );
}

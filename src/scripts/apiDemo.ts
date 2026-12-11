import homePage from '../data/homePage.json';
import type { HelloApiResponse } from '../types/demo';

const { form, response } = homePage.apiDemo;

function resolveEndpoint(name: string): string {
  const encoded = encodeURIComponent(name);
  return response.endpoint.replace('{name}', encoded);
}

function renderJson(panel: HTMLElement, value: unknown): void {
  panel.textContent = JSON.stringify(value, null, 2);
}

export function initApiDemo(): void {
  const input = document.getElementById(form.inputId) as HTMLInputElement | null;
  const button = document.getElementById(form.buttonId) as HTMLButtonElement | null;
  const panel = document.getElementById(response.panelId) as HTMLElement | null;

  if (!input || !button || !panel) {
    return;
  }

  let loading = false;

  const setName = (name: string) => {
    const trimmed = name.trim();
    return trimmed.length > 0 ? trimmed : form.defaultName;
  };

  const run = async () => {
    if (loading) {
      return;
    }

    loading = true;
    const previousLabel = button.textContent;
    button.disabled = true;
    button.textContent = form.loadingLabel;
    button.setAttribute('aria-busy', 'true');
    panel.textContent = form.loadingLabel;
    panel.setAttribute('aria-live', 'polite');

    try {
      const url = resolveEndpoint(setName(input.value));
      const result = await fetch(url, {
        headers: { Accept: 'application/json' },
      });

      if (!result.ok) {
        throw new Error(`Request failed with status ${result.status}`);
      }

      const data = (await result.json()) as HelloApiResponse;
      renderJson(panel, data);
    } catch {
      panel.textContent = response.errorMessage;
    } finally {
      loading = false;
      button.disabled = false;
      button.removeAttribute('aria-busy');
      if (previousLabel !== null) {
        button.textContent = previousLabel;
      } else {
        button.textContent = form.buttonLabel;
      }
    }
  };

  button.addEventListener('click', (event) => {
    event.preventDefault();
    void run();
  });

  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      void run();
    }
  });

  panel.textContent = response.emptyState;
  panel.setAttribute('aria-live', 'polite');
}

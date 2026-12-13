import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { vi } from 'vitest';
import { routes } from './app.routes';
import { AUTH_STORAGE_KEY } from './auth/auth-store';
import { LAYOUT_STORAGE_KEY, LayoutPreferences } from './layout/layout-preferences';

describe('Omahsinau shell', () => {
  beforeEach(() => {
    localStorage.removeItem(LAYOUT_STORAGE_KEY);
    localStorage.removeItem(AUTH_STORAGE_KEY);
    vi.stubGlobal('matchMedia', vi.fn(() => ({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })));
    vi.stubGlobal('ResizeObserver', class {
      observe = vi.fn();
      disconnect = vi.fn();
    });
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
  });

  afterEach(() => vi.unstubAllGlobals());

  it('lists every category in the catalog and menus, and omits demo account actions', async () => {
    const harness = await RouterTestingHarness.create('/');
    const root = harness.routeNativeElement!;
    const labels = () => Array.from(
      root.querySelectorAll('app-sidebar nav .menu-item:not(.more-toggle)'),
      (item) => item.textContent?.trim(),
    );
    const expected = [
      'Beranda',
      'Tes CPNS',
      'Psikotest Online',
      'TOEFL',
      'SMA Kelas 12',
      'SIMAK UI',
    ];

    expect(root.querySelector('main h1')?.textContent).toBe('Belajar terarah, ujian lebih siap.');
    expect(Array.from(root.querySelectorAll('.subject-card h3'), (item) => item.textContent)).toEqual([
      'Tes CPNS',
      'Psikotest Online',
      'TOEFL',
      'SMA Kelas 12',
      'SIMAK UI',
    ]);
    expect(labels()).toEqual(expected);
    expect(root.querySelector('[data-panel="profile"], [data-panel="notifications"]')).toBeNull();
    expect(root.querySelector('[data-panel="settings"]')).not.toBeNull();

    TestBed.inject(LayoutPreferences).sidebarMode.set('horizontal');
    await harness.fixture.whenStable();
    expect(root.querySelector('.horizontal-navigation')).not.toBeNull();
    expect(labels()).toEqual(expected);
  });

  it('keeps the category menu item active on its category page', async () => {
    const harness = await RouterTestingHarness.create('/kategori/toefl');
    const active = harness.routeNativeElement!.querySelector('app-sidebar .menu-item.active');
    expect(active?.textContent?.trim()).toBe('TOEFL');
  });

  it('lists the packages inside a category', async () => {
    const harness = await RouterTestingHarness.create('/kategori/cpns');
    const root = harness.routeNativeElement!;

    expect(root.querySelector('main h1')?.textContent).toBe('Tes CPNS');
    expect(Array.from(root.querySelectorAll('.subject-card h3'), (item) => item.textContent)).toEqual([
      'Tes CPNS 2019',
      'Tes CPNS 2020',
      'Tes CPNS 2024',
      'Tes CPNS 2026',
    ]);
  });
});

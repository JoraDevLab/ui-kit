import { TestBed } from '@angular/core/testing';
import { JUI_STORAGE_PREFIX, juiStorageKey } from './storage-prefix.token';
import { JuiThemeService } from './theme.service';
import { JuiTextScaleService } from './text-scale.service';

describe('JUI_STORAGE_PREFIX', () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => localStorage.clear());

  it('builds keys by plain concatenation', () => {
    expect(juiStorageKey('jui-', 'mode')).toBe('jui-mode');
    expect(juiStorageKey('', 'mode')).toBe('mode');
  });

  describe('with the default prefix', () => {
    it('JuiThemeService persists under jui-*', () => {
      const theme = TestBed.inject(JuiThemeService);

      theme.setMode('light');
      theme.setPalette('ocean');
      theme.setVariant('accented');
      theme.setContrast('high');

      expect(localStorage.getItem('jui-mode')).toBe('light');
      expect(localStorage.getItem('jui-palette')).toBe('ocean');
      expect(localStorage.getItem('jui-variant')).toBe('accented');
      expect(localStorage.getItem('jui-contrast')).toBe('high');
      expect(localStorage.getItem('mode')).toBeNull();
    });

    it('JuiTextScaleService persists under jui-text-scale', () => {
      TestBed.inject(JuiTextScaleService).setScale('l');

      expect(localStorage.getItem('jui-text-scale')).toBe('l');
      expect(localStorage.getItem('text-scale')).toBeNull();
    });
  });

  describe('with an overridden prefix', () => {
    beforeEach(() => {
      TestBed.configureTestingModule({
        providers: [{ provide: JUI_STORAGE_PREFIX, useValue: 'x-' }],
      });
    });

    it('JuiThemeService writes and restores under the override', () => {
      localStorage.setItem('x-palette', 'ember');

      const theme = TestBed.inject(JuiThemeService);
      expect(theme.palette()).toBe('ember');

      theme.setMode('light');
      expect(localStorage.getItem('x-mode')).toBe('light');
      expect(localStorage.getItem('jui-mode')).toBeNull();
    });

    it('JuiTextScaleService shares the same prefix', () => {
      localStorage.setItem('x-text-scale', 's');

      const textScale = TestBed.inject(JuiTextScaleService);
      expect(textScale.scale()).toBe('s');

      textScale.setScale('xl');
      expect(localStorage.getItem('x-text-scale')).toBe('xl');
      expect(localStorage.getItem('jui-text-scale')).toBeNull();
    });
  });
});

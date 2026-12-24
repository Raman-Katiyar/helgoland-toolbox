import { inject, TestBed } from '@angular/core/testing';

import { NotifierService } from './notifier.service';

describe('NotifierService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [NotifierService],
    });
  });

  it('should be created', inject(
    [NotifierService],
    (service: NotifierService) => {
      expect(service).toBeTruthy();
    },
  ));

  it('should render notification text as plain text, not HTML', inject(
    [NotifierService],
    (service: NotifierService) => {
      const payload = '<img src="x" onerror="window.__xss = true">';
      service.notify(`Added timeseries: ${payload}`);
      const element = document.getElementById('helgoland-notifier');
      expect(element).toBeTruthy();
      // The payload must not be parsed into a DOM element (XSS via
      // labels coming from a remote sensor service).
      expect(element!.querySelector('img')).toBeNull();
      expect(element!.textContent).toContain(payload);
    },
  ));
});

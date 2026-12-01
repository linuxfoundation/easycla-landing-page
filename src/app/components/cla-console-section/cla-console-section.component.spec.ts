// Copyright The Linux Foundation and each contributor to CommunityBridge.
// SPDX-License-Identifier: MIT

import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { ClaConsoleSectionComponent } from './cla-console-section.component';
import { StorageService } from 'src/app/core/services/storage.service';
import { EnvConfig } from 'src/app/config/cla-env-utils';
import { AppSettings } from 'src/app/config/app-settings';
import { environment } from 'src/environments/environment';

describe('ClaConsoleSectionComponent', () => {
  let component: ClaConsoleSectionComponent;
  let fixture: ComponentFixture<ClaConsoleSectionComponent>;
  let header: HTMLElement;

  beforeEach(waitForAsync(() => {
    header = document.createElement('div');
    header.id = 'lfx-header';
    document.body.appendChild(header);

    TestBed.configureTestingModule({
      declarations: [ ClaConsoleSectionComponent ],
      providers: [
        { provide: StorageService, useValue: { setItem: () => {} } },
      ],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ClaConsoleSectionComponent);
    component = fixture.componentInstance;
    component.consoleMetadata = { title: 'Organizations', highlights: [] };
    fixture.detectChanges();
  });

  afterEach(() => {
    header.remove();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('sends Organizations to the Company lens home', () => {
    const open = spyOn(window, 'open');
    component.onClickProceed('Organizations');
    expect(open).toHaveBeenCalledOnceWith(environment.companyLensURL, '_self');
    expect(environment.companyLensURL).toMatch(/^https:\/\/app\.(dev\.)?lfx\.dev\/company$/);
  });

  it('still sends Projects to the Project Console', () => {
    const open = spyOn(window, 'open');
    component.onClickProceed('Projects');
    expect(open).toHaveBeenCalledOnceWith(EnvConfig.default[AppSettings.PROJECT_CONSOLE_LINK_V2], '_self');
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CulturaSugeridaPage } from './cultura-sugerida.page';

describe('CulturaSugeridaPage', () => {
  let component: CulturaSugeridaPage;
  let fixture: ComponentFixture<CulturaSugeridaPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(CulturaSugeridaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

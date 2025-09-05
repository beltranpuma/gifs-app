import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GifsMenuSideOptions } from './gifs-menu-side-options';

describe('GifsMenuSideOptions', () => {
  let component: GifsMenuSideOptions;
  let fixture: ComponentFixture<GifsMenuSideOptions>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GifsMenuSideOptions]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GifsMenuSideOptions);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

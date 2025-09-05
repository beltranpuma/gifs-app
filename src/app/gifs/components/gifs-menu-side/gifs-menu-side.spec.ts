import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GifsMenuSide } from './gifs-menu-side';

describe('GifsMenuSide', () => {
  let component: GifsMenuSide;
  let fixture: ComponentFixture<GifsMenuSide>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GifsMenuSide]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GifsMenuSide);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

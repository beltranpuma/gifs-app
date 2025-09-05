import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GifsMenuSideHeader } from './gifs-menu-side-header';

describe('GifsMenuSideHeader', () => {
  let component: GifsMenuSideHeader;
  let fixture: ComponentFixture<GifsMenuSideHeader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GifsMenuSideHeader]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GifsMenuSideHeader);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

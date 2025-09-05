import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GifsItem } from './gifs-item';

describe('GifsItem', () => {
  let component: GifsItem;
  let fixture: ComponentFixture<GifsItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GifsItem]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GifsItem);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

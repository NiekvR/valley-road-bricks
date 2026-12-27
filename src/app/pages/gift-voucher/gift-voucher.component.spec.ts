import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GiftVoucherComponent } from './gift-voucher.component';

describe('GiftVoucherComponent', () => {
  let component: GiftVoucherComponent;
  let fixture: ComponentFixture<GiftVoucherComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GiftVoucherComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GiftVoucherComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

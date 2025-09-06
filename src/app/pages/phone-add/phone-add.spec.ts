import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PhoneAdd } from './phone-add';

describe('PhoneAdd', () => {
  let component: PhoneAdd;
  let fixture: ComponentFixture<PhoneAdd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PhoneAdd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PhoneAdd);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

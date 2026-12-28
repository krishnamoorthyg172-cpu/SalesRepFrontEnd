import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CustomerPrebookingComponent } from './customer-prebooking-component';

describe('CustomerPrebookingComponent', () => {
  let component: CustomerPrebookingComponent;
  let fixture: ComponentFixture<CustomerPrebookingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomerPrebookingComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CustomerPrebookingComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SalesRepLogin } from './sales-rep-login';

describe('SalesRepLogin', () => {
  let component: SalesRepLogin;
  let fixture: ComponentFixture<SalesRepLogin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SalesRepLogin],
    }).compileComponents();

    fixture = TestBed.createComponent(SalesRepLogin);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

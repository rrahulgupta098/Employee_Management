import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DesignationComponent } from './designation';

describe('DesignationComponent', () => {
  let component: DesignationComponent;
  let fixture: ComponentFixture<DesignationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DesignationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DesignationComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

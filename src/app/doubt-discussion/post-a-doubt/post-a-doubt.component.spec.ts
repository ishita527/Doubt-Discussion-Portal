import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostADoubtComponent } from './post-a-doubt.component';

describe('PostADoubtComponent', () => {
  let component: PostADoubtComponent;
  let fixture: ComponentFixture<PostADoubtComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PostADoubtComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PostADoubtComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskForm } from './task-form';

fdescribe('TaskForm', () => {
    let fixture: ComponentFixture<TaskForm>;
    let component: TaskForm;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [TaskForm]
        }).compileComponents()
        fixture = TestBed.createComponent(TaskForm)
        component = fixture.componentInstance;
        fixture.detectChanges();
    })

    it('should show validation error when submitting empty title', () => {
        const form: HTMLFormElement = fixture.nativeElement.querySelector('form');
        form.dispatchEvent(new Event('submit'));
        fixture.detectChanges();

        const errorEl = fixture.nativeElement.querySelector('.error-text');

        expect(errorEl?.textContent).toContain('Task title is required.');

    })

    it('should emit taskAdded and reset form on valid submit', () => {
        const emitSPy = spyOn(component.taskAdded, "emit");
        component.title = "hello"
        component.priority = 'high';
        fixture.nativeElement.querySelector('form').dispatchEvent(new Event('submit'))
        fixture.detectChanges()

        expect(emitSPy).toHaveBeenCalledOnceWith({
            title: "hello",
            priority: 'high'
        })
        expect(component.title).toBe('');
        expect(component.priority).toBe('medium');

    })

})
import { HttpErrorResponse } from '@angular/common/http';
import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { finalize } from 'rxjs';
import { Product, ProductInput } from '../../models/products';
import { ProductService } from '../../data-access/product.service';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css',
})
export class ProductForm implements OnChanges {
  private readonly productService = inject(ProductService);

  @Input() productToEdit: Product | null = null;
  @Output() productSaved = new EventEmitter<void>();
  @Output() editCancelled = new EventEmitter<void>();

  isSaving = signal(false);
  errorMessage = signal('');
  successMessage = signal('');

  // This component owns the form fields and their validation rules.
  productForm = new FormGroup({
    title: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    icon: new FormControl('', { nonNullable: true }),
    location: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    price: new FormControl(0, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(0)],
    }),
    description: new FormControl('', { nonNullable: true }),
    inStock: new FormControl(true, { nonNullable: true }),
  });

  ngOnChanges(changes: SimpleChanges): void {
    if (!changes['productToEdit']) {
      return;
    }

    this.errorMessage.set('');

    if (this.productToEdit) {
      this.successMessage.set('');
      this.productForm.setValue({
        title: this.productToEdit.title,
        icon: this.productToEdit.icon ?? '',
        location: this.productToEdit.location,
        price: this.productToEdit.price,
        description: this.productToEdit.description ?? '',
        inStock: this.productToEdit.inStock ?? true,
      });
    } else {
      this.resetForm();
    }
  }

  saveProduct(): void {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }

    this.errorMessage.set('');
    this.successMessage.set('');
    this.isSaving.set(true);

    const values = this.productForm.getRawValue();
    const productInput: ProductInput = {
      title: values.title.trim(),
      icon: values.icon.trim(),
      location: values.location.trim(),
      price: values.price,
      description: values.description.trim(),
      inStock: values.inStock,
    };

    const productBeingEdited = this.productToEdit;
    const saveRequest = productBeingEdited
      ? this.productService.updateProduct(productBeingEdited._id, productInput)
      : this.productService.createProduct(productInput);

    saveRequest
      .pipe(finalize(() => this.isSaving.set(false)))
      .subscribe({
        next: () => {
          this.successMessage.set(
            productBeingEdited ? 'Product updated successfully.' : 'Product added successfully.',
          );
          if (!productBeingEdited) {
            this.resetForm();
          }
          this.productSaved.emit();
        },
        error: (error: unknown) => {
          this.errorMessage.set(this.getErrorMessage(error));
        },
      });
  }

  cancelEdit(): void {
    this.errorMessage.set('');
    this.successMessage.set('');
    this.editCancelled.emit();
  }

  clearMessages(): void {
    this.errorMessage.set('');
    this.successMessage.set('');
  }

  private resetForm(): void {
    this.productForm.reset({
      title: '',
      icon: '',
      location: '',
      price: 0,
      description: '',
      inStock: true,
    });
  }

  private getErrorMessage(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      const apiMessage: unknown = error.error?.message;
      if (typeof apiMessage === 'string') {
        return apiMessage;
      }
      return `The save request failed (HTTP ${error.status}). Check the product details and API.`;
    }

    return 'The product could not be saved. Please try again.';
  }
}

import { Component, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Registration Form');
  displayName=signal('');
  displayEmail=signal('');
  displayPassword=signal('');
  displayAddress=signal('');

  getValues(name: string, email: string, password: string, address: string) {
    this.displayName.set(name);
    this.displayEmail.set(email);
    this.displayPassword.set(password);
    this.displayAddress.set(address);
    console.log('Name:', name);
    console.log('Email:', email);
    console.log('Password:', password);
    console.log('Address:', address);
  }
}

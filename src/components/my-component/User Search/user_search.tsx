import { Component, h, State } from '@stencil/core';

@Component({
  tag: 'user-search',
  styleUrl: 'user-search.css',
  shadow: true,
})
export class UserSearch {
  @State() users: any[] = [];
  @State() searchText: string = '';

  handleInput(event: any) {
    this.searchText = event.target.value;
  }

  async searchUser() {
    if (this.searchText.trim() === '') return;

    const response = await fetch(`https://jsonplaceholder.typicode.com/users`);
    const data = await response.json();

    // Filter by name
    this.users = data.filter((user: any) =>
      user.name.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  render() {
    return (
      <div class="container">
        <h2>User Search App 👤</h2>

        <div class="search-box">
          <input
            type="text"
            placeholder="Enter name..."
            onInput={(e) => this.handleInput(e)}
          />
          <button onClick={() => this.searchUser()}>Search</button>
        </div>

        <div class="results">
          {this.users.length > 0 ? (
            this.users.map((user) => (
              <div class="card">
                <h3>{user.name}</h3>
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>City:</strong> {user.address.city}</p>
              </div>
            ))
          ) : (
            <p class="no-results">No results found</p>
          )}
        </div>
      </div>
    );
  }
}


<!DOCTYPE html>
<html>
<head>
    <title>Edit Employee</title>
</head>
<body>

    <h1>Edit Employee</h1>

    <form action="{{ route('employees.update', $employee->id) }}" method="POST">
        @csrf
        @method('PUT')

        <div>
            <label>Name:</label>
            <input type="text" name="name"
                   value="{{ old('name', $employee->name) }}">

            @error('name')
                <p style="color:red">{{ $message }}</p>
            @enderror
        </div>

        <br>

        <div>
            <label>Email:</label>
            <input type="email" name="email"
                   value="{{ old('email', $employee->email) }}">

            @error('email')
                <p style="color:red">{{ $message }}</p>
            @enderror
        </div>

        <br>

        <div>
            <label>Designation:</label>
            <input type="text" name="designation"
                   value="{{ old('designation', $employee->designation) }}">

            @error('designation')
                <p style="color:red">{{ $message }}</p>
            @enderror
        </div>

        <br>

        <button type="submit">Update Employee</button>
    </form>

    <br>

    <a href="{{ route('employees.index') }}">Back to Employee List</a>

</body>
</html>

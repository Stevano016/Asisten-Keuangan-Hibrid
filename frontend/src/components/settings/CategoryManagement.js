import React, { useState, useEffect } from 'react';

const CategoryManagement = () => {
  const [categories, setCategories] = useState([]);
  const [editingCategory, setEditingCategory] = useState(null);
  const [newCategory, setNewCategory] = useState('');
  const [categoryType, setCategoryType] = useState('expense'); // 'expense' or 'income'
  const [errors, setErrors] = useState({});

  // Initialize with mock data
  useEffect(() => {
    setCategories([
      { id: 1, name: 'Makanan', type: 'expense' },
      { id: 2, name: 'Transportasi', type: 'expense' },
      { id: 3, name: 'Tagihan', type: 'expense' },
      { id: 4, name: 'Gaji', type: 'income' },
      { id: 5, name: 'Bonus', type: 'income' },
      { id: 6, name: 'Investasi', type: 'income' }
    ]);
  }, []);

  const validateCategory = (name) => {
    if (!name.trim()) {
      setErrors({ name: 'Nama kategori wajib diisi' });
      return false;
    }

    // Check for duplicate category names
    const duplicate = categories.find(
      c => c.name.toLowerCase() === name.toLowerCase() && 
      (!editingCategory || c.id !== editingCategory.id)
    );

    if (duplicate) {
      setErrors({ name: 'Kategori dengan nama ini sudah ada' });
      return false;
    }

    setErrors({});
    return true;
  };

  const handleAddCategory = () => {
    if (!validateCategory(newCategory)) return;

    const newCat = {
      id: categories.length > 0 ? Math.max(...categories.map(c => c.id)) + 1 : 1,
      name: newCategory,
      type: categoryType
    };

    setCategories([...categories, newCat]);
    setNewCategory('');
    setCategoryType('expense');
  };

  const handleEditCategory = (category) => {
    setEditingCategory(category);
    setNewCategory(category.name);
    setCategoryType(category.type);
  };

  const handleUpdateCategory = () => {
    if (!validateCategory(newCategory)) return;

    setCategories(
      categories.map(c => 
        c.id === editingCategory.id 
          ? { ...c, name: newCategory, type: categoryType } 
          : c
      )
    );
    
    setEditingCategory(null);
    setNewCategory('');
    setCategoryType('expense');
  };

  const handleCancelEdit = () => {
    setEditingCategory(null);
    setNewCategory('');
    setCategoryType('expense');
    setErrors({});
  };

  const handleDeleteCategory = (id) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus kategori ini?')) {
      setCategories(categories.filter(c => c.id !== id));
    }
  };

  const getCategoriesByType = (type) => {
    return categories.filter(c => c.type === type);
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">Manajemen Kategori</h2>

      {/* Add/Edit Category Form */}
      <div className="bg-gray-50 p-4 rounded-lg dark:bg-gray-700">
        <h3 className="font-medium text-gray-700 mb-3 dark:text-gray-300">
          {editingCategory ? 'Edit Kategori' : 'Tambah Kategori Baru'}
        </h3>
        
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            placeholder="Nama kategori"
            className={`flex-1 p-2 border rounded-md dark:bg-gray-600 dark:border-gray-500 dark:text-white ${errors.name ? 'border-red-500 dark:border-red-500' : 'border-gray-300 dark:border-gray-500'}`}
          />
          
          <select
            value={categoryType}
            onChange={(e) => setCategoryType(e.target.value)}
            className="p-2 border border-gray-300 rounded-md dark:bg-gray-600 dark:border-gray-500 dark:text-white"
          >
            <option value="expense" className="dark:bg-gray-600 dark:text-white">Pengeluaran</option>
            <option value="income" className="dark:bg-gray-600 dark:text-white">Pemasukan</option>
          </select>
          
          <button
            onClick={editingCategory ? handleUpdateCategory : handleAddCategory}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 dark:hover:bg-blue-700"
          >
            {editingCategory ? 'Update' : 'Tambah'}
          </button>
          
          {editingCategory && (
            <button
              onClick={handleCancelEdit}
              className="bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600 dark:hover:bg-gray-600"
            >
              Batal
            </button>
          )}
        </div>
        
        {errors.name && <p className="text-red-500 text-sm mt-1 dark:text-red-400">{errors.name}</p>}
      </div>

      {/* Categories List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Expense Categories */}
        <div>
          <h3 className="font-medium text-gray-700 mb-3 flex items-center dark:text-gray-300">
            <span className="w-3 h-3 bg-red-500 rounded-full mr-2"></span>
            Kategori Pengeluaran
          </h3>
          <div className="space-y-2">
            {getCategoriesByType('expense').map((category) => (
              <div key={category.id} className="flex justify-between items-center p-3 bg-white border rounded-md dark:bg-gray-700 dark:border-gray-600">
                <span className="text-gray-800 dark:text-gray-200">{category.name}</span>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEditCategory(category)}
                    className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteCategory(category.id)}
                    className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Income Categories */}
        <div>
          <h3 className="font-medium text-gray-700 mb-3 flex items-center dark:text-gray-300">
            <span className="w-3 h-3 bg-green-500 rounded-full mr-2"></span>
            Kategori Pemasukan
          </h3>
          <div className="space-y-2">
            {getCategoriesByType('income').map((category) => (
              <div key={category.id} className="flex justify-between items-center p-3 bg-white border rounded-md dark:bg-gray-700 dark:border-gray-600">
                <span className="text-gray-800 dark:text-gray-200">{category.name}</span>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEditCategory(category)}
                    className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteCategory(category.id)}
                    className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryManagement;
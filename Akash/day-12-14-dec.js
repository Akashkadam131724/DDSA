// Input: root = [1,null,2,3]

// Output: [1, 2, 3]

// Input: root = [1,2,3,4,5,null,8,null,null,6,7,9]

// Output: [1,2,4,5,6,7,3,8,9]

function TreeNode(val, left, right) {
  this.val = (val === undefined ? 0 : val)
  this.left = (left === undefined ? null : left)
  this.right = (right === undefined ? null : right)
}

const root = new TreeNode(1, null, new TreeNode(2, new TreeNode(3, null, null), null));

// console.log(root);

function preorderTraversal(root) {
  let res = [];

  function traverse(node) {
    if (node === null) return;

    res.push(node.val);

    traverse(node.left);
    traverse(node.right);
  }

  traverse(root);

  return res;
}


var inorderTraversal = function (root) {
  let res = [];

  function traverse(node) {
    if (node === null) return;


    traverse(node.left);
    res.push(node.val);
    traverse(node.right);
  }

  traverse(root);

  return res;
};

var postorderTraversal = function (root) {
  let res = [];

  function traverse(node) {
    if (node === null) return;

    traverse(node.left);
    traverse(node.right);
    res.push(node.val);

  }

  traverse(root);

  return res;
};